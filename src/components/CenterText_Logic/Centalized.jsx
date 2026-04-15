import "./Centalized.css";

const CentralizedSection = ({ heading, subText }) => (
  <>
    <style>{`
      .centralized-wrapper {
        text-align: center;
        padding: clamp(3rem, 6vw, 5rem) 2rem;
        margin: 0rem 0rem;
        position: relative;
        overflow: hidden;
      }

      .centralized-text {
        font-size: clamp(3.5rem, 10vw, 13rem);
        font-weight: 900;
        background: linear-gradient(180deg, #FF0096 0%, #000000 130%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        opacity: 0.6;
        margin: 0;
        line-height: 0.85;
        z-index: 1;
        position: relative;
        white-space: nowrap;
        display: block;
        width: 100%;
      }

      .centralized-text-small {
        font-size: clamp(1.6rem, 4vw, 4.5rem);
        color: #FF0097;
        margin: 0;
        font-weight: 400;
        white-space: nowrap;
        position: absolute;
        bottom: clamp(3rem, 6vw, 5rem);
        left: 50%;
        transform: translateX(-50%) translateY(45%);
        z-index: 10;
      }
    `}</style>

    <div className="centralized-wrapper">

      {/* capital bg text */}
      <h1 className="centralized-text">
        {heading}
      </h1>

      {/* Small bg Text */}
      <p className="centralized-text-small">
        {subText}
      </p>

    </div>
  </>
);

export default CentralizedSection;