// import React from "react";
import "./index.css";
import mrdash from "../../assets/images/kidslearning.jpeg";

const ChatAi = () => {
  // const handleOpenLink = () => {
  //   const link = "https://chatai.dashlanguageschool.com.ng/";
  //   window.open(link, "_blank", "noopener,noreferrer");
  // };
  return (
    <div className="chatai__container">
      <img
        src={mrdash}
        className="chatai__picture"
        alt="Our AI Chat Assistant, Mr Dash"
      />

      <div className="chatai__content">
        <h2 className="heading-primary">DLS Children Multilingual Club</h2>
        <p>
          Are you a parent who wants your child to speak at least one foreign
          language? The DLS Children Multilingual Club (part of the MAKE A CHILD
          GLOBAL program) is designed for children aged 3 to 14. The club offers
          engaging language courses in German, French, Portuguese, and Spanish.
          Through fun activities like singing, games, and interactive
          communication, children learn and practice their chosen languages
          every Saturday, either in person or online. Give your child the gift
          of language! Join the club today.
        </p>
        
        <a href="mailto:info@dashlanguageschool.com.ng" className="chatai__button">Contact Us</a>
      </div>
    </div>
  );
};

export default ChatAi;
