import React from 'react'

const LoginUser = () => {
  return (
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
    <div className="containerLoginUser">
    <div className='card' style={{width:'500px',height:'400px'}}>
        <img  style={{width:'500px'}} src="https://media.istockphoto.com/id/1373477369/photo/shot-of-a-handsome-young-man-using-a-digital-tablet-at-the-gym.jpg?s=612x612&w=0&k=20&c=EWlw_NDvlZlEHU-LoR-AjFYIEPM_zHk2GODM1Psjz-w=" alt="" />
      <h2>Are you a gym owner</h2>
    </div>
    <div className='card' style={{width:'500px',height:'400px'}}>
        <img style={{width:'500px'}} src="https://media.istockphoto.com/id/1125866500/photo/keeping-up-with-the-latest-anywhere-anytime.jpg?s=612x612&w=0&k=20&c=nnFL1FSs_qkfboPtpg3Izp1728eiorovRHx6Qljid_c=" alt="" />
      <h2>Are you a gym user</h2>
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

export default LoginUser