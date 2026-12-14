"use client"
import { ContactSection, CoursesOverview, DirectorProfile, Header, Hero, LearningExperience, WhyVarunam, Footer } from "./Component";
import { CustomCursor } from "./Component/ui";


// now we are done with landing page and from now we will work on sign up, sign in and login with mongodb and from now we will make this landing site to full functional working app of varunam where user and onwer and data all will work with database api authentication and guide me how do i make this functionallity

export default function Home() {
  const handleScrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
      // Accessibility: focus first input field for screen readers / keyboard
      setTimeout(() => {
        const firstInput = document.getElementById('parentName') || document.getElementById('studentName');
        firstInput?.focus();
      }, 400);
    }
  };

  return (
    <>
      {/* <div id="main-container" className="bg-[#D4FFFD] w-screen h-screen overflow-x-hidden m-0 p-0 text-black">

      </div> */}
      <div className="min-h-screen flex flex-col bg-warm-100 text-navy-950 relative selection:bg-gold-200 selection:text-navy-950">
      {/* Custom Cursor follower for mouse devices only (respects touch & reduced-motion) */}
      <CustomCursor />

      {/* Header Navigation */}
      <Header
        onBookDemoClick={handleScrollToContact}
        onCounsellingClick={handleScrollToContact}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onBookDemoClick={handleScrollToContact}
          onCounsellingClick={handleScrollToContact}
        />

        <CoursesOverview
          onBookDemoClick={handleScrollToContact}
          onCounsellingClick={handleScrollToContact}
        />

        <WhyVarunam
          onBookDemoClick={handleScrollToContact}
          onCounsellingClick={handleScrollToContact}
        />

        {/* Step 15: Learning Experience Section */}
        {/* <LearningExperience /> */}

        {/* Step 14: Director's Profile Section */}
        <DirectorProfile
          onBookDemoClick={handleScrollToContact}
          onCounsellingClick={handleScrollToContact}
        />

        {/* Step 9: Demo & Contact Section */}
        <ContactSection />
      </main>

      {/* Step 10: Polished Naval-Themed Footer */}
      <Footer />
    </div>
    </>
  );
}

// git status                   # See changes
// git add .                    # Stage all changes
// git commit -m "Update code" # Commit
// git push origin main         # Push to GitHub (replace 'main' with your branch name)
