import DogSeal from "./DogSeal";

/** The homepage prints a miniature of the same cover, without the opening controls. */
export default function ComicCover({ preview = false }: { preview?: boolean }) {
  return (
    <div id={preview ? undefined : "ccover"} className="cc-cover">
      <div className="cc-top">
        <div className="cc-title">
          Dog
          <br />
          on Loop
        </div>
        <div className="cc-no">
          No.<b>1</b>DEC 2026
          <br />
          ₹0
        </div>
      </div>
      <div className="cc-art">
        <DogSeal id={preview ? "seal-preview" : "seal-cover"} className="cc-seal" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/comic/me.svg" width="685" height="715" fetchPriority="high" alt="Comic portrait of Sahiljeet Singh Kalsi" />
        <div className="cc-burst"><span>The origin<br/>story!</span></div>
      </div>
      <div className="cc-bottom">
        STARRING <b>SAHILJEET SINGH KALSI</b> · PRODUCT ENGINEER
      </div>
      {!preview && (
        <>
          <button className="cc-open" type="button" data-advance aria-label="Open the comic" />
          <div className="cc-shade" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
