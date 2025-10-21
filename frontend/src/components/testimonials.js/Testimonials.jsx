import React from 'react'
import "./testimonials.css";
import Localimage1 from "./WhatsApp Image 2024-10-03 at 13.30.13_929ede3b.jpg";
import Localimage2 from "./WhatsApp Image 2024-10-03 at 13.39.37_3593d243.jpg";
import Localimage3 from "./WhatsApp Image 2024-10-03 at 13.28.36_15f5e00c.jpg";
import Localimage4 from "./WhatsApp Image 2024-09-30 at 11.58.09_a1cdaef6.jpg";

const Testimonials = () => {
    const testimonialsData = [
        {
          id: 1,
          name: "Sourav Kumar Panda",
          position: "Student",
          message:
            "This platform helped me learn so effectively. The courses are amazing and the instructors are top-notch.",
          image:
            Localimage1,
        },
        {
          id: 2,
          name: "Chinmay ranjan Sahu",
          position: "Student",
          message:
            "I've learned more here than in any other place. The interactive lessons and quizzes make learning enjoyable.",
          image:
            Localimage2,
        },
        {
          id: 3,
          name: "Santosh Ku. Sahoo",
          position: "Student",
          message:
            "This platform helped me learn so effectively. The courses are amazing and the instructors are top-notch.",
          image:
            Localimage3,
        },
        {
          id: 4,
          name: "Bhabani sankar sahoo",
          position: "Student",
          message:
            "I've learned more here than in any other place. The interactive lessons and quizzes make learning enjoyable.",
          image:
            Localimage4,
        },
      ];
  return (
     <section className="testimonials">
        <h2>What our students say</h2>
        <div className="testimonials-cards">
            {
                testimonialsData.map((e)=>(
                    <div className='testimonial-card' key ={e.id}>
                        <div className="student-image">
                            <img src={e.image} alt=""/>
                        </div>
                        <p className="message">{e.message}</p>
                        <div className='info'>
                            <p className='name'>{e.name}</p>
                            <p className="position">{e.position}</p>
                        </div>
                    </div>
                ))
            }
        </div>
     </section>
  )
}

export default Testimonials