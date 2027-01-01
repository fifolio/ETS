"use client";

import { LOGGED_IN_NAV_ITEMS } from "@/constants/nav-items";
import type { LoggedInLinksProps } from "@/types/nav";

import { LogOutButton } from "./log-out-button";
import { NavLinks } from "./nav-links";

export function LoggedInLinks({ name }: LoggedInLinksProps) {
    return (
        <>
            <NavLinks items={LOGGED_IN_NAV_ITEMS} /> | {name} | <LogOutButton />
        </>
    );
}
