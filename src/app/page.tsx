import Image from "next/image";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "BMS School | Best English Medium School in Bansi",
  description: "Discover BMS School in Bansi, offering quality education, experienced teacher and a supportive learning envirment for student",
};



export default function Home() {
  return (
    <>
    <div className="bg-[#354550] py-10 text-white overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs md:text-sm font-medium tracking-wide text-sky-200 bg-sky-900/50 border border-sky-400/30 rounded-full fade-in-up shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
              Excellence in Education & Character
            </span>
            <h1 className="text-3xl lg:text-5xl font-bold fade-in-up">Welcome to BMS School</h1>
            <h1 className="text-2xl lg:text-2xl fade-in-up">Shaping Bright Minds for a Better Tomorrow</h1>
            <p className="mt-4 fade-in-up">Located in [Sample City, India] — accessible and student-friendly campus.</p>
          </div>
          <div className="h-64 flex items-center justify-center fade-in-up">
             <img src="/images/Group 47.png" alt="Students learning at BMS School Bansi" className="max-w-full max-h-full object-contain" />
          </div>
        </div>
      </div>
    </div>
    {/* about section */}{" "}
    <section className="mt-8 container mx-auto px-4 bg-gray-100 py-16 rounded-2xl">
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center gap-2">
           <div><h1 className="text-3xl font-bold fade-in-up">Who We Are</h1>
              <p className="fade-in-up">At BMS School, we believe education is more than academics. We nurture confidence, discipline, and values to prepare students for life.</p>
               <p className="fade-in-up">Our school provides a safe and supportive environment.
                  where every child can discover their true potential. BMS School balances knowledge with character.</p>
               <p className="fade-in-up">Founded on the belief that every child is unique, BMS School offers opportunities for growth through academics, sports, and the arts.
                Education is not limited to books. At BMS School, we inspire creativity, leadership, and social responsibilit</p>
               </div>
           <div  className="flex items-center justify-center fade-in-up">
            {/*second img*/}
            <img src="/images/about3men.png" alt="Students at BMS School Bansi" className="w-full h-auto max-h-[400px] object-contain block" /></div>
        </div>
      </div>
    </section>
    {/* services section */}
    <section>
  <div className="fade-in-up">
       <img src="/images/3men.png" alt="Teachers and students at BMS School Bansi" className="fluid w-full h-full object-cover mt-8"/>
  </div>
    </section>
    <section>
            <div className="container my-[50px]">
        <div className="grid md:grid-cols-3 items-center gap-4">
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#354550] fade-in-up">
              Our Achievements
            </h2>
          </div>
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
        </div>
            </div>
    </section>
    <section>
        <div className="container mt-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10 max-w-4xl mx-auto px-5">
            {/* Card 1 */}
            <div className="md:mt-[80px] border-[4px] border-[#4885AF] rounded-lg shadow-lg text-center overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl fade-in-up">
              <div className="bg-white p-6 flex-1 flex items-center justify-center">
                <Image
                  src="/images/sri.png" // अपनी इमेज का पाथ यहाँ बदलें
                  alt="trophy received by BMS School"
                  width={100}
                  height={100}
                  className="mx-auto rounded-full"
                />
              </div>
              <div className="bg-[#EAF4FF] p-6 flex-1 flex flex-col justify-center">
                <h1 className="text-xl font-semibold text-[#354550] mb-2"> Academic Excellence</h1>
                <p className="text-gray-600 text-sm">Consistently achieving top results in board examinations and academic competitions.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="border-[4px] border-[#4885AF] rounded-lg shadow-lg text-center overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl fade-in-up">
              <div className="bg-[#354550] p-6 flex-1 flex items-center justify-center">
                <div className="bg-white p-2 rounded-full inline-flex">
                  <Image
                    src="/images/trophy (1).png" // अपनी इमेज का पाथ यहाँ बदलें
                    alt="Card Image 2"
                    width={100}
                    height={100}
                    className="mx-auto rounded-full width-[100%]"
                  />
                </div>
              </div>
              <div className="bg-[#EAF4FF] p-6 flex-1 flex flex-col justify-center">
                <h1 className="text-xl font-semibold text-[#354550] mb-2">Innovation & Creativity</h1>
                <p className="text-gray-600 text-sm">Consistently achieving top results in board examinations and academic competitions.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="md:mt-[80px] border-[4px] border-[#4885AF] rounded-lg shadow-lg text-center overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl fade-in-up">
              <div className="bg-[#354550] p-6 flex-1 flex items-center justify-center">
                <div className="bg-white p-2 rounded-full inline-flex">
                  <Image
                    src="/images/trophy (2).png" // अपनी इमेज का पाथ यहाँ बदलें
                    alt="Card Image 3"
                    width={100}
                    height={100}
                    className="mx-auto rounded-full width-[100%]"
                  />
                </div>
              </div>
              <div className="bg-[#EAF4FF] p-6 flex-1 flex flex-col justify-center">
                <h1 className="text-xl font-semibold text-[#354550] mb-2">Sports Achievements</h1>
                <p className="text-gray-600 text-sm">Consistently achieving top results in board examinations and academic competitions.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="border-[4px] border-[#4885AF] rounded-lg shadow-lg text-center overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl fade-in-up">
              <div className="bg-white p-6 flex-1 flex items-center justify-center">
                <Image
                  src="/images/group 48.png" // अपनी इमेज का पाथ यहाँ बदलें
                  alt="Card Image 4"
                  width={100}
                  height={100}
                  className="mx-auto rounded-full "
                />
              </div>
              <div className="bg-[#EAF4FF] p-6 flex-1 flex flex-col justify-center">
                <h1 className="text-xl font-semibold text-[#354550] mb-2"> Community Impact</h1>
                <p className="text-gray-600 text-sm">Consistently achieving top results in board examinations and academic competitions.</p>
              </div>
            </div>
          </div>
      </div>
    </section>
     <section className="mt-[60px] md:mt-[150px]">
  <div className="fade-in-up">
       <img src="/images/ourstaff.png" alt="Staff and teachers at BMS School Bansi" className="fluid w-full h-full object-cover mt-8"/>
  </div>
  <div className="mt-[30px] flex flex-col items-center font-bold text-3xl text-[#354550] fade-in-up">
    <div className="w-fit">
      <h1>Our Facilities</h1>
      <hr className="h-[3px] bg-[#354550] border-0" />
    </div>
  </div>
    </section>
             <section>
            <div className="container my-[50px]">
        <div className="grid md:grid-cols-3 items-center gap-4">
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#354550] fade-in-up">
              Our Achievements
            </h2>
          </div>
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
        </div>
            </div>
    </section>
         <section className="container mx-auto px-4 bg-gray-100 py-16 my-10 rounded-2xl">
          <div className="container">
                 <p className="fade-in-up pb-5">
                     At BMS School, we provide modern classrooms equipped with smart boards to make learning interactive and engaging. Our well‑stocked library offers a wide range of books and digital resources for curious minds. Science and computer labs are designed to give students hands‑on experience with experiments and technology. A spacious playground encourages sports, fitness, and teamwork among children. The school also features an art and music room where creativity finds its true expression. Safe and hygienic drinking water facilities are available throughout the campus. We maintain a dedicated medical room to ensure health and safety for all students. Transportation services are reliable and secure, connecting students from different parts of the city. The school cafeteria serves nutritious meals to promote healthy eating habits. With these facilities, BMS School ensures a balanced environment where academics, activities, and well‑being go hand in hand.
                 </p>
                 </div>
         </section>
   </>
  );
}
