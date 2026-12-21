import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;
export const retrievePopularLaptops = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularLaptops,
);

export const retrieveNewLaptops = createSelector(
  selectHomePage,
  (HomePage) => HomePage.newLaptops,
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers,
);
