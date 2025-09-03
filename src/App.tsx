import { Link } from "react-router";
import * as React from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

function App() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex items-center justify-center bg-cover bg-fired-red">
      <div className="flex flex-col items-center w-[80%] bg-fired-black">
        <div className="flex flex-col p-5">
          <img onClick={() => setOpen(true)} src="/external/images/fillerimg.png" className="border-4 border-fired-silver hover:cursor-pointer" />
          <Lightbox
            open={open}
            close={() => setOpen(false)}
            slides={[{ src: "/external/images/fillerimg.png" }, { src: "/external/images/fillerimg.png" }, { src: "/external/images/fillerimg.png" }]}
          />
          <section className="flex justify-between"></section>
        </div>
        <div>
          <h1 className="text-subheader text-center">LETS GET FIRED UP!</h1>
          <p className="text-body">
            FIREDUP is a workout program dedicated to keep you both motivated, on schedule with your workouts, and FIRED UP!!!{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
