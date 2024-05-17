import React from 'react'
import './dashboard.css'
import img1 from './photo-1542291026-7eec264c27ff-removebg-preview.png'
import img2 from './photo-1595348020949-87cdfbb44174-removebg-preview.png'
import img3 from './photo-1621057621391-7ed446a24b41-removebg-preview.png'
import img4 from './premium_photo-1664884884474-1fe1b7b43ee1-removebg-preview.png'

export const Products = () => {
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
    <div>
        <div>
        <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder=" Search..."
        />
        <select
          className="select-option"
          
        >
          <option value=""><i className="fa  fa-list"></i> All Categories</option>
          {/* Add options dynamically based on your product categories */}
          <option value="category1">Category 1</option>
          <option value="category2">Category 2</option>
          <option value="category3">Category 3</option>
        </select>
      </div>
        </div>
   <h1 style={{margin:'30px 80px',textAlign:'left'}}>All Our Products</h1>
   <div className='col1'>
   <div className="container2">
        <div className="card">
            <div className="imgBx">
                <img src={img1} alt="nike-air-shoe"/>
            </div>

            <div className="contentBx">

                <h2>Nike Shoes</h2>

                <div className="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'20px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
                <img src={img2} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
                <img src={img3} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
   </div>
   <div className='col1'>
   <div class="container2">
        <div class="card">
            <div class="imgBx">
                <img src={img3} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
                <img src={img1} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img2} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
   </div>
   <div className='col1'>
   <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img3} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img3} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img2} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
   </div>
   <div className='col1'>
   <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img1} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img3} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
    </div>
    <div class="container2">
        <div class="card">
            <div class="imgBx">
            <img src={img1} alt="nike-air-shoe"/>
            </div>

            <div class="contentBx">

                <h2>Nike Shoes</h2>

                <div class="size">
                    <h3>Size :</h3>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span style={{marginBottom:'10px !important'}}>10</span>
                </div>

                <div class="color">

                    <h3>Color :</h3>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <a href="#">Buy Now</a>
            </div>

        </div>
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
