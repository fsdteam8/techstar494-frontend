import { Banner } from '@/components/shared/legalSection/Banner'
import FaqComponent from '@/components/shared/section/Faq/FAQComponent'
import TreeWrapper from '@/providers/tree-wrapper'

export default function page() {
  return (
    <div className="bg-[#F9FAFC]">
      {/* banner section */}
      <Banner
        title="About Us"
        description="The Ground Rules - Everything You Need to Know Before Shopping with Us"
        image="/conditionTwo.png"
      />

      {/* about section*/}
      <TreeWrapper>
        <div className="pt-10 md:pt-16 lg:pt-[94px]">
          <h2 className="leading-[120%] text-center text-[20px] md:text-[36px] font-semibold mb-5 md:mb-8 text-[#6B46C1]">
            About Us
          </h2>

          {/* line  */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {/* Left bar */}
            <div className="w-[12px] h-[4px] bg-[#D1C6EC] opacity-30" />

            {/* Center bar */}
            <div className="w-[40px] h-[4px] bg-[#6B46C1]" />

            {/* Right bar */}
            <div className="w-[12px] h-[4px] bg-[#D1C6EC] opacity-30" />
          </div>
          {/* lorem ipsum text */}
          <div className="container mx-auto">
            <p className="text-center text-gray-600 leading-[260%] ">
              We are a company dedicated to providing the best products and
              services to our customers. Our mission is to ensure customer
              satisfaction through quality and innovation. Lorem ipsum dolor sit
              amet consectetur, adipisicing elit. Nostrum corporis adipisci
              consequatur recusandae est dolore distinctio ducimus. Unde nihil
              magni qui fugit sequi eum sit quaerat tenetur dolore. Fuga harum
              quas aspernatur est, quos dolorem, voluptatibus neque optio
              obcaecati rem sit exercitationem cupiditate consequatur non
              accusantium! Quidem quisquam, sed natus cumque ex beatae amet!
              Sapiente, autem cum ex quo eius esse assumenda eum consequatur
              soluta molestiae provident nam inventore incidunt. Facilis
              veritatis error quaerat excepturi labore illum praesentium officia
              placeat quidem, id libero facere minus a eaque eligendi tempora
              alias culpa accusamus! Maxime facere tenetur voluptatibus, odio
              quis magni libero blanditiis velit minima magnam voluptatum vitae
              quibusdam quo, nisi sequi harum culpa autem odit aspernatur vero
              totam illum amet. Nesciunt consequuntur modi eos iure aspernatur
              est natus odit dolores reprehenderit repellat, voluptas molestiae
              unde sint quidem officiis quibusdam numquam dolor nobis! Vel
              laborum debitis aut facere. Ratione odit molestiae sapiente, id
              unde, laboriosam nobis aliquam quia, voluptas pariatur officiis
              corrupti voluptatibus sed error cum! Repellat corporis neque iure
              aperiam voluptatem aspernatur, totam facere fugit sint animi
              doloremque! Earum, voluptatem sint. Culpa exercitationem molestias
              ex aliquam est earum eaque sed nobis veritatis dicta perspiciatis
              unde beatae sequi, facilis doloremque eius architecto quisquam
              dolores harum reiciendis laboriosam veniam! Placeat quo
              cupiditate, in, modi nemo assumenda deleniti quas magni tempora,
              eius molestiae ab commodi dolorem reiciendis fuga tenetur laborum
              excepturi inventore sint. Vel eveniet nihil doloribus qui! Quos
              pariatur quo, voluptas eius, quisquam sit minima cumque totam
              nihil adipisci asperiores natus doloremque? Architecto voluptates
              numquam dolores non eius, molestiae excepturi distinctio est rerum
              mollitia optio corrupti ea vitae aliquam itaque ut atque
              accusantium vel ratione laboriosam. Architecto doloremque
              laudantium veniam aliquid soluta autem ullam, distinctio fugiat
              rerum assumenda exercitationem reiciendis error quas sapiente vero
              facilis, labore expedita dolorum nobis, voluptatibus iusto
              placeat? Obcaecati!
            </p>
          </div>
        </div>

        {/* FAQ secition */}
        <FaqComponent />
      </TreeWrapper>
    </div>
  )
}
