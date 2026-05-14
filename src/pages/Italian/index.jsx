import React from "react";
import WhyLanguage from "../../components/Grids/WhyLanguage";
import LanguageBanner from "../../components/Banner/LanguageBanner";
import InformationBox from "../../components/Information-box";
import ItalianCard from "../../components/Card/ItalianCard";
import BasicTable from "../../components/Table/BasicTable";

function Italian() {
  return (
    <>
      <LanguageBanner
        heading="Learn Italian with DASH Language School"
        paragraph="Ciao! Are you interested in one of our immersive Italian language courses? Don’t worry, we’ve got you covered."
        countrycode="IT"
      />

      <section>
        <WhyLanguage
          title="Why Learn Italian"
          about="Italian is the official language of Italy, San Marino, and Vatican City. It's also widely spoken in parts of Switzerland, Croatia, and by millions of speakers around the world. As one of the most beautiful and melodic languages, Italian opens the door to rich culture, art, music, and culinary traditions."
          subtitle="Do you need to learn Italian for university admission, reconnecting with family, professional growth, or travel?"
          anotherparagraph="Our Italian courses at DASH are designed to build your skills in SPEAKING, WRITING, READING, and LISTENING. Whether you join us ONSITE or ONLINE, you'll learn at your own pace in a flexible and effective environment."
          paragraph="Our certified instructors will assess your current Italian language level at the start. At DASH, we use modern teaching tools, including updated textbooks and multimedia resources, to make your learning experience engaging and dynamic."
          standard="Our Comprehensive Standard Language Course runs for 6 Weeks + 1 Week of intensive exam-focused revision. The program includes 54 instructional hours (9 hours per week). Alternatively, our Weekend Track spans 7 Weeks + 1 Week of exam preparation with 5 hours of weekend-only sessions."
        />
        <div>
          <h2 className="heading-primary">
            Browse through our comprehensive Italian courses
          </h2>
          <div className="card__container">
            <ItalianCard/>
          </div>
        </div>

        <BasicTable />
        <InformationBox />
      </section>
    </>
  );
}

export default Italian;
