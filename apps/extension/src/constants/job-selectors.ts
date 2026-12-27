import type { JobBoardId, JobSelectors } from "~types/job"

export const JOB_SELECTORS: Partial<Record<JobBoardId, JobSelectors>> = {
  linkedin: {
    title: [
      "[data-sdui-screen*='JobDetails'] a[href*='/jobs/view/']",
      ".job-details-jobs-unified-top-card__job-title h1",
      ".job-details-jobs-unified-top-card__job-title",
      ".top-card-layout__title"
    ],
    company: [
      "[data-sdui-screen*='JobDetails'] a[href*='/company/']",
      ".job-details-jobs-unified-top-card__company-name",
      ".topcard__org-name-link",
      ".top-card-layout__card a[href*='/company/']"
    ],
    description: [
      "[data-testid='expandable-text-box']",
      "#job-details",
      ".jobs-description__content",
      ".jobs-description-content__text",
      ".show-more-less-html__markup",
      ".description__text"
    ]
  },
indeed: {
    title: [
      "[data-testid='vj-job-title']",
      "h1[data-testid='jobsearch-JobInfoHeader-title']",
      ".jobsearch-JobInfoHeader-title"
    ],
    company: [
      "[data-testid='company-info-metadata'] a[href*='/cmp/']",
      "[data-testid='company-info-metadata'] > div > div:first-child",
      "[data-testid='viewjob-main-content'] a[href*='/cmp/']",
      "[data-testid='inlineHeader-companyName']",
      "[data-company-name='true']",
      ".jobsearch-CompanyInfoContainer a"
    ],
    description: [
      "[data-testid='viewjob-job-content']",
      ".simple-job-description-html",
      ".react-native-html-content",
      "#jobDescriptionText",
      ".jobsearch-JobComponent-description"
    ]
  },
  glassdoor: {
    title: [
      "[data-test='job-details-header'] h1",
      "h1[id^='jd-job-title']"
    ],
    company: [
      "[data-test='job-details-header'] [class*='EmployerProfile_employerNameHeading']",
      "[data-test='employer-name']",
      "[class*='EmployerProfile_employerName']"
    ],
    description: [
      "[class*='JobDetails_jobDescription']",
      "[data-test='jobDescriptionContent']",
      ".jobDescriptionContent",
      "#JobDescriptionContainer"
    ]
  }
}