interface BannerProps {
  title: string;
  description: string;
  image?: string;
}

export const Banner: React.FC<BannerProps> = ({
  title,
  description,
  image,
}) => {
  return (
    <section className="relative w-full h-[300px] md:h-[400px] lg:h-[524px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: image ? `url(${image})` : undefined,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(25,0,60,0.5)] to-[rgba(186,137,255,0.5)]" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto">
          <div
            className="
              flex flex-col text-white gap-4
              lg:max-w-[779px]
            "
          >
            <h1
              className="
                font-bold
                text-2xl md:text-4xl lg:text-[48px] 
                leading-[120%]
                tracking-normal
              "
            >
              {title}
            </h1>
            <p
              className="
                font-medium
                text-sm md:text-lg lg:text-[20px] 
                leading-[120%]
                tracking-normal
              "
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
