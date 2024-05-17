import React,{ useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import img from '../alonso-reyes-0HlI76m4jxU-unsplash.jpg'
const HomePage = () => {
  useEffect(() => {
    AOS.init({
      easing: 'ease', 
    }); 
  }, []);
  return (
    <div>
       <div>
        <div className='Navbar'>
           <h1>FitTogether</h1>
           <div className='items'>
               <p>Home</p>
               <p>Products</p>
               <p>MemberShip</p>
               <p>Guide</p>
               <p>GymCommunity</p>
           </div>

          <div>
            <button>Get Started</button>
          </div>
        </div>
        <header class="header">
    <h1 class="title">GET fit & strong <br /> with <span>FitTogether</span>
    <br /> <button style={{fontSize:'20px'}}>
               JOIN US NOW  <i class="fa fa-solid fa-arrow-right"></i>
     </button>
    </h1>
   

  </header>

       </div>
    <div className='allElements'>
    <div className='allservices'>
          <h2>The Best Programs We Offer For YOU 💪🏻</h2>
          <div className='services' data-aos="fade-down">
    <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyqxD80sfI8O7htWIeahf_y4XjljQzMjlidSQHPDB9NDO_sNM--zuYvpHeLp1xKwarorQ&usqp=CAU" alt="" />
        <h3>Best Gyms</h3>
        <p>Discover the top-rated gyms in your area offering state-of-the-art facilities and expert trainers.</p>
    </div>
    <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOy9VmxfXPR6dLQQ0YJvPnFtjmjWnzXzIcpt9Bhi1r3QPuvGNrNUdnJt_ia0ZStM5-Mks&usqp=CAU" alt="" />
        <h3>Gym Products</h3>
        <p>Explore a wide range of high-quality gym products and equipment to enhance your workout routine.</p>
    </div>
    <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyv4qIjXnNhoRWh68lHfcHSZXVwt1ppXmWQWUzkH2R8EQyDSTT_iJyVWVrvVtiHWUPAXY&usqp=CAU" alt="" />
        <h3>Gym Community</h3>
        <p>Join our vibrant gym community and connect with like-minded fitness enthusiasts to stay motivated and inspired.</p>
    </div>
    <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsx0y4y1j7cH3ttbgtObGa923hDSD5DnYNNA4EYSefg6WbNkYrHn8OL2BHKTfmtCEs-EY&usqp=CAU" alt="" />
        <h3>Personal Training</h3>
        <p>Get personalized training sessions tailored to your fitness goals and receive expert guidance every step of the way.</p>
    </div>
</div>

        </div> 
    <blockquote class="otro-blockquote">
    The only bad workout is the one that didn't happen.
  <span> Jason MCLEISCH</span>
</blockquote>
    <div>
      <div className='whyUs'>
      <div data-aos="fade-right">
        <h2>Why Choose Us</h2>
          <div class="content">
           <ul>
          <div style={{display:'flex',alignItems:'center'}}>
          <i class="fa fa-solid fa-check"></i>  <li>Abonnement flexible pour accéder à des salles de sport de qualité dans diverses régions avec des tarifs journaliers.</li>
          </div>
          <div style={{display:'flex',alignItems:'center'}}>
           <i class="fa fa-solid fa-check"></i>  <li>Communauté dynamique via le Gym Community Canal pour partager les progrès et les conseils.</li>
           </div>
           <div style={{display:'flex',alignItems:'center'}}>
           <i class="fa fa-solid fa-check"></i>  <li>Fonctionnalité de partage de playlists pour découvrir et partager de la musique motivante.</li>
           </div>
           <div style={{display:'flex',alignItems:'center'}}>

           <i class="fa fa-solid fa-check"></i> <li>Expérience holistique motivante, connectante et inspirante.</li>
           </div>
           </ul>
          </div>
        </div>
        <div data-aos="fade-left">
             <img src={'https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGd5bXxlbnwwfHwwfHx8MA%3D%3D'} alt="" />
        </div>
       
      </div>
     </div>
       <div>
      
       </div>
       <div className='container'>
        <div className="parag" data-aos="fade-right">
          <h2 >Today is Another chance to <span className='slo'>Become Stronger</span></h2>
          <p>Transform your fitness journey with our gym selector app,<br />
           designed to match you with the perfect workout environment. <br/>
            Whether you're a beginner or a seasoned athlete, 
             we'll help you find the ideal gym <br /> to reach your goals. <br />
            <strong> Join us today and take the first step towards a stronger, healthier you!</strong>
            </p>
        </div>
        <div className='pic' data-aos="fade-left">
           <img className='img1' src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGd5bSUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D" alt="" />
           <img className='img2' src="https://plus.unsplash.com/premium_photo-1661580282598-6883482b4c8e?dpr=2&w=306&auto=format&fit=crop&q=60&crop=entropy&cs=tinysrgb&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjF8fGd5bSUyMG1hbnxlbnwwfDB8fHwxNzE0Mjc5NTc0fDE&ixlib=rb-4.0.3" alt="" />
           <img className='img3' src="https://images.unsplash.com/photo-1584380931214-dbb5b72e7fd0?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGd5bSUyMHdvbWFufGVufDB8fDB8fHww" alt="" />

        </div>
       </div>
    </div>
       <footer class="footer">
    <div class="containers row">
        <div class="footer-col">
            <h4 style={{fontSize:'30px !important'}}><span className='brandName' style={{fontSize:'30px !important'}}>FitTogether</span></h4>
            <ul>
                <li><a href="#">about us</a></li>
                <li><a href="#">our services</a></li>
                <li><a href="#">privacy policy</a></li>
                <li><a href="#">visit website</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>get help</h4>
            <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">shipping</a></li>
                <li><a href="#">returns</a></li>
                <li><a href="#">order status</a></li>
                <li><a href="#">payment options</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>online shop</h4>
            <ul>
                <li><a href="#">download</a></li>
                <li><a href="#">changelog</a></li>
                <li><a href="#">github</a></li>
                <li><a href="#">all version</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>follow us</h4>
            <div class="social-links">
                <a href="#"><i class="fa fa-brands fa-facebook-f"></i></a>
                <a href="#"><i class="fa fa-brands fa-x-twitter"></i></a>
                <a href="#"><i class="fa fa-brands fa-instagram"></i></a>
                <a href="#"><i class="fa fa-brands fa-linkedin-in"></i></a>
            </div>
        </div>
    </div>
</footer>
       
    </div>
  )
}

export default HomePage