import { HomePage } from "./home-page";
import { Intro } from "./intro/intro";

/** Always renders the scrolling homepage — mobile snap route removed. */
export function ResponsiveHomePage() {
  return (
    <>
      <Intro />
      <HomePage />
    </>
  );
}
