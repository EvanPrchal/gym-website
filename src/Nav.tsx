import { Link } from "react-router";
const Nav = () => {
  return (
    <div className="sticky flex justify-around border-b items-center border-fired-silver">
      <section className="text-header flex justify-around w-full">
        <Link to="/">
          <h1>Home</h1>
        </Link>
        <Link to="/classes">
          <h1>Classes</h1>
        </Link>
        <Link to="/trainers">
          <h1>Trainers</h1>
        </Link>
      </section>
      <section>
        <Link to="/" className="flex text-fired-red">
          <h2 className="font-accent text-logotype">5</h2>
          <h1 className="font-logotype text-logotype">FiredUp</h1>
          <h2 className="font-accent text-logotype">6</h2>
        </Link>
      </section>
      <section className="text-header flex justify-around w-full">
        <Link to="/join">
          <h1>Login</h1>
        </Link>
        <Link to="/about">
          <h1>About</h1>
        </Link>
        <Link to="/contacts">
          <h1>Contacts</h1>
        </Link>
      </section>
    </div>
  );
};

export default Nav;
