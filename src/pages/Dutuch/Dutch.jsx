import "./Dutch.css";
import WhyLanguage from "../../components/Grids/WhyLanguage";
import LanguageBanner from "../../components/Banner/LanguageBanner";
import DutchCard from "../../components/Card/DutchCard";

const Dutch = () => {
  return (
    <>
      <LanguageBanner
        heading="Learn Dutch with DASH Language School"
        paragraph="Hallo! We are glad you are interested in learning Dutch. Whether it is for study, work, relocation, or personal growth, DASH Language School is here to guide you every step of the way."
        countrycode="NL"
      />

      <section>
        <WhyLanguage
          title="Why Learn Dutch"
          about="Dutch is the official language of the Netherlands and one of the official languages of Belgium. It is also spoken in Suriname and parts of the Caribbean. Learning Dutch opens doors to education, business, and cultural integration in Dutch-speaking countries."
          subtitle="Do you need to learn Dutch for university admission, relocation, family reunification, professional growth, or business opportunities?"
          anotherparagraph="Our comprehensive Dutch courses at DASH help students build strong communication skills in speaking, writing, reading, and listening. You can learn at your own pace through our PHYSICAL (ONSITE) or ONLINE (OFFSITE) classes."
          paragraph="Our experienced and qualified instructors assess your Dutch language level at the start of your course.
          At DASH, we use modern teaching tools, updated textbooks, and audiovisual materials to ensure a practical, engaging, and effective learning experience."
          standard="Our Comprehensive Standard Dutch Course runs for 6 Weeks plus 1 Week for exam preparation. It is a 54-hour program divided into 9 hours weekly. For busy learners, we also offer Weekend Classes which run for 7 Weeks plus 1 Week for intensive exam preparation, totaling 54 hours at 5 hours per weekend."
        />

        <div>
          <h2 className="heading-primary">
            Browse through our comprehensive Dutch courses
          </h2>
          <div className="card__container">
            <DutchCard />
          </div>
        </div>
      </section>
    </>
  );
};

export default Dutch;