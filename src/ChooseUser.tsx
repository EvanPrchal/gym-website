import Button from "./Button";
import { Link } from "react-router";
const ChooseUser = () => {
  return (
    <div className="flex justify-center flex-col">
      <h1 className="text-header self-center">Select Account Type</h1>
      <section className="text-subheader flex flex-row justify-around">
        <Link to={"/memberlogin"}>
          <Button text="Member" />
        </Link>
        <Link to={"trainerlogin"}>
          {" "}
          <Button text="Trainer" />
        </Link>
      </section>
    </div>
  );
};

export default ChooseUser;
