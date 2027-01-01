import { HomePage } from "./home-page";
import { readSignature } from "./intro/read-signature";

/** Always renders the scrolling homepage — mobile snap route removed. */
export function ResponsiveHomePage() {
  return <HomePage signature={readSignature()} />;
}
