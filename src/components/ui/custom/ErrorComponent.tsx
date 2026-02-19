import { CircleOff } from "lucide-react";
import { TextEffect } from "../text-effect";

interface Props {
  message: string;
}

const ErrorComponent = ({ message }: Props) => {
  return (
    <div className="w-full flex flex-col gap-2 justify-center items-center min-h-[400px] font-inter">
      <CircleOff className="h-7 w-7 text-red-600" />
      <p className="max-w-[400px] text-center text-14px text-tourHub-gray">
        <TextEffect per="char" preset="fade">
          {message ??
            "An error occurred while fetching data. Please try again later."}
        </TextEffect>
      </p>
    </div>
  );
};

export default ErrorComponent;
