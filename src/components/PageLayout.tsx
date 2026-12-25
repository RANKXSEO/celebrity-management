import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingCta from "./FloatingCta";
import WorkbookLinks from "./WorkbookLinks";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <>
    <Navbar />
    <main id="main-content">
      {children}
      <WorkbookLinks />
    </main>
    <Footer />
    <FloatingCta />
  </>
);

export default PageLayout;
