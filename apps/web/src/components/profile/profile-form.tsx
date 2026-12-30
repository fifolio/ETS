"use client";

import { useState } from "react";

import { CheckboxGroup } from "@/components/form/checkbox-group";
import { EMPLOYMENT_TYPES } from "@/constants/employment-types";
import { SEARCH_GUIDE_UPDATE_COST } from "@/constants/search-guide";
import { SENIORITY_LEVELS } from "@/constants/seniority-levels";
import { WORK_ARRANGEMENTS } from "@/constants/work-arrangements";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useJobCatalog } from "@/hooks/use-job-catalog";
import { useTranslation } from "@/hooks/use-translation";
import { buildJobSelection } from "@/lib/catalog/build-job-selection";
import { parseProfileForm } from "@/lib/profile/parse-profile-form";
import { readProfilePrefs } from "@/lib/profile/read-profile-prefs";
import { saveProfile } from "@/services/profile/save-profile";
import { useAuthStore } from "@/stores/auth/auth-store";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";

import { JobPicker } from "./job-picker";

export function ProfileForm() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const refresh = useAuthStore((state) => state.refresh);
    const loadOnboarding = useOnboardingStore((state) => state.load);
    const [saved, setSaved] = useState(false);

    const current = user ? readProfilePrefs(user) : null;
    const catalog = useJobCatalog({
        industryId: current?.industryId ?? "",
        jobId: current?.jobId ?? "",
    });

    const { busy, error, handleSubmit } = useFormSubmit(async (data) => {
        if (!user) {
            return;
        }
        const selection = buildJobSelection(
            catalog.industries,
            catalog.jobs,
            catalog.industryId,
            catalog.jobId,
        );
        if (!selection) {
            throw new Error(t("profile.chooseIndustryAndRole"));
        }
        setSaved(false);
        await saveProfile(user.prefs, { ...parseProfileForm(data), ...selection });
        await refresh();
        await loadOnboarding();
        setSaved(true);
    });

    if (!user || !current) {
        return null;
    }

    return (
        <form onSubmit={handleSubmit}>
            <JobPicker
                industries={catalog.industries}
                jobs={catalog.jobs}
                industryId={catalog.industryId}
                jobId={catalog.jobId}
                onIndustryChange={catalog.selectIndustry}
                onJobChange={catalog.selectJob}
            />
            {catalog.error && <p role="alert">{t(catalog.error)}</p>}
            <br />
            <label>
                {t("profile.field.seniority")}{" "}
                <select name="seniority" required defaultValue={current.seniority}>
                    <option value="">{t("profile.choose")}</option>
                    {SENIORITY_LEVELS.map(({ value, label }) => (
                        <option key={value} value={value}>
                            {t(label)}
                        </option>
                    ))}
                </select>
            </label>
            <br />
            <label>
                {t("profile.field.yearsOfExperience")}{" "}
                <input
                    name="yearsOfExperience"
                    type="number"
                    min={0}
                    max={60}
                    step={1}
                    required
                    defaultValue={current.yearsOfExperience ?? ""}
                />
            </label>
            <br />
            <label>
                {t("profile.field.currentLocation")}{" "}
                <input name="currentLocation" required defaultValue={current.currentLocation} />
            </label>
            <br />
            <label>
                {t("profile.field.desiredLocations")}{" "}
                <textarea
                    name="desiredLocations"
                    required
                    defaultValue={current.desiredLocations.join(", ")}
                />
            </label>
            <br />
            <CheckboxGroup
                name="workArrangements"
                legend={t("profile.field.workArrangements")}
                options={WORK_ARRANGEMENTS}
                selected={current.workArrangements}
            />
            <CheckboxGroup
                name="employmentTypes"
                legend={t("profile.field.employmentTypes")}
                options={EMPLOYMENT_TYPES}
                selected={current.employmentTypes}
            />
            <label>
                <input name="willingToRelocate" type="checkbox" defaultChecked={current.willingToRelocate} />{" "}
                {t("profile.willingToRelocate")}
            </label>
            <br />
            <p>{t("profile.searchGuideNote", { cost: SEARCH_GUIDE_UPDATE_COST })}</p>
            <button type="submit" disabled={busy}>
                {t("profile.save")}
            </button>
            {saved && <p>{t("profile.saved")}</p>}
            {error && <p role="alert">{error}</p>}
        </form>
    );
}