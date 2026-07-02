import collaboration from "../images/consulting-collaboration.jpg";
import clientMeeting from "../images/consulting-client-meeting.jpg";
import strategy from "../images/consulting-strategy.jpg";
import office from "../images/consulting-office.jpg";

/** Four unique consulting photos — each used in distinct page sections */
export const CONSULTING_IMAGES = {
  collaboration,
  clientMeeting,
  strategy,
  office,
};

export const PAGE_IMAGES = {
  homeHero: collaboration,
  aboutHero: clientMeeting,
  aboutCard: office,
  aboutHomeSection: strategy,
  contactHero: office,
  contactSidebar: clientMeeting,
  testimonialsHero: strategy,
  testimonialsFeatured: collaboration,
  faqHero: clientMeeting,
  faqSidebar: strategy,
  policiesHero: office,
  portfolio: [office, clientMeeting, strategy],
};

export default PAGE_IMAGES;
