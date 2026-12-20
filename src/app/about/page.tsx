import React from 'react'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About BMS School in Bansi",
  description: "Learning about BMS School Bansi, Our Vision Our Mission, education values and commitment to providing quliety education ",
};


export default function about() {
  return (
    <>
    <div className="container mx-auto px-4 mt-6">
        <img src="/images/children.png" alt="Students of BMS School Bansi" className="w-full h-auto max-h-[450px] object-contain block mx-auto fade-in-up"/>
    </div>

    <section>
      <div className="bg-[#354550] mt-6">
         <div className="container py-[40px] px-4 mx-auto">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div><h1 className="text-4xl font-bold text-white py-4 fade-in-up">BMS School</h1>
            <p className="text-white fade-in-up">At BMS School, learning begins with our Nursery and Kindergarten classes, where children explore the world through play, stories, colors, and creative activities. We believe the early years should be joyful, nurturing, and full of discovery.</p>
              <p className='text-white fade-in-up mt-3'>As students progress to Primary and Middle School, we focus on building a strong academic foundation. Our curriculum blends modern teaching methods with traditional values, ensuring that every child develops confidence, curiosity, and discipline.</p>
            </div>
              <div className="flex items-center justify-center fade-in-up">
            <img src="/images/aboutUs.jpg" alt="BMS School building in Bansi" className="w-full h-auto max-h-[350px] object-contain block mx-auto"/>
          </div>
               </div>
          </div>
          </div>
    </section>

    <div className="container mx-auto px-4 grid md:grid-cols-2 mt-[50px] gap-8 items-center">
      {/* Row 1: Director */}
      <div className="flex justify-center fade-in-up">
        <img src="/images/Rectangle 16.png" alt="Director of BMS School Bansi" className="w-full h-auto max-h-[450px] object-contain block mx-auto" />
      </div>
      <div className="p-5 flex flex-col justify-center bg-gray-50 rounded-lg fade-in-up">
        <h1 className='text-blue-500 text-3xl font-bold fade-in-up'>Director Sir</h1>
        <h1 className='text-2xl py-3 fade-in-up'>Aryan Srivastav</h1>
        <p className="text-gray-700 fade-in-up">“I am proud to lead BMS School, having completed my higher education in [City/University] and dedicated my career to nurturing young minds. With years of experience in academic leadership, I strive to create an environment where every child feels inspired to learn. Our vision is to blend tradition with modern education, ensuring holistic growth. Together, we aim to prepare students for a bright and responsible future ”.</p>
      </div>

      {/* Row 2: Principal */}
      <div className="p-5 flex flex-col justify-center bg-gray-100 text-left rounded-lg fade-in-up order-2 md:order-1">
        <h1 className='text-blue-500 text-3xl font-bold fade-in-up'>Principal Sir</h1>
        <h1 className='text-2xl py-3 fade-in-up'>Poonam Srivastav</h1>
        <p className="text-gray-700 fade-in-up">“I am proud to lead BMS School, having completed my higher education in [City/University] and dedicated my career to nurturing young minds. With years of experience in academic leadership, I strive to create an environment where every child feels inspired to learn. Our vision is to blend tradition with modern education, ensuring holistic growth. Together, we aim to prepare students for a bright and responsible future ”.</p>
      </div>
      <div className="flex justify-center fade-in-up order-1 md:order-2">
        <img src="/images/Group 13.png" alt="Principal of BMS School Bansi" className="w-full h-auto max-h-[450px] object-contain block mx-auto" />
      </div>
    </div>

              <section className="container mx-auto px-4">
            <div className="my-[50px]">
        <div className="grid md:grid-cols-3 items-center gap-4">
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#354550] fade-in-up">
              Our story
            </h2>
          </div>
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
        </div>
            </div>
            <div>
            <p className="mt-3 fade-in-up">The journey of BMS School began with a simple dream — to create a place where children could learn with joy, curiosity, and confidence. What started as a small initiative by passionate educators has now grown into a vibrant institution that nurtures young minds from Nursery to Senior Secondary.</p>
              <p className='mt-4 fade-in-up'>In the early years, BMS School was built on the belief that education is not just about books, but about shaping character and values. Over time, with the support of dedicated teachers and visionary leadership, the school expanded its facilities, introduced modern teaching methods, and embraced technology to keep pace with the changing world.</p>
             </div>
    </section>

     <div className="container mx-auto px-4 my-[50px]">
        <div className="grid md:grid-cols-3 items-center gap-4">
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#354550] fade-in-up">
              Our Culture
            </h2>
          </div>
          <div className="h-[3px] bg-[#354550] fade-in-up"></div>
        </div>
            </div>

       <div className="container mx-auto px-4 grid md:grid-cols-2 mt-[10px] gap-10 items-center pb-20">
                  <div>
                        <p className="py-2 md:mt-8 fade-in-up">Our classrooms encourage collaboration and curiosity, where students learn not only from books but also from each other. Festivals, art exhibitions, and cultural programs are celebrated with enthusiasm, ensuring that every child feels connected to their heritage while embracing modern ideas.</p>
                         <p className="fade-in-up mt-3">“I am proud to lead BMS School, having completed my higher education in [City/University] and dedicated my career to nurturing young minds. With years of experience in academic leadership, I strive to create an environment where every child feels inspired to learn. Our vision is to blend tradition with modern education, ensuring holistic growth. Together, we aim to prepare students for a bright and responsible future ”.</p>
                     </div>
          <div className="flex items-center justify-center fade-in-up">
            <img src="/images/culture.png" alt="Students participating in cultural activities at BMS School Bansi" className="w-full h-auto max-h-[340px] object-contain block mx-auto" />
          </div>
            </div>
    </>
  )
}
