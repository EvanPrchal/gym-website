type ButtonProps = {
  text: string;
};
const Button: React.FC<ButtonProps> = ({ text }) => {
  return (
    <button className="text-subheader px-4 bg-fired-white text-fired-black rounded-full border-4 border-fired-silver hover:bg-fired-red hover:text-fired-white hover:cursor-pointer active:bg-fired-brown active:border-0">
      {text}
    </button>
  );
};
export default Button;
