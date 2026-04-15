import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* 🔥 SMALL HERO CAROUSEL */}
      <div className="hero">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop={true}
        >
          <SwiperSlide>
            <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b" />
          </SwiperSlide>

          <SwiperSlide>
            <img src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246" />
          </SwiperSlide>

          <SwiperSlide>
            <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f" />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* 🔥 CATEGORY SECTION */}
      <div className="section">
        <h2>Shop by Category</h2>

        <div className="categories">
          <Link to="/men" className="card">Men</Link>
          <Link to="/women" className="card">Women</Link>
          <Link to="/kids" className="card">Kids</Link>
        </div>
      </div>

      {/* 🔥 TRENDING SECTION */}
      <div className="section">
        <h2>Trending Now</h2>

        <div className="products">
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd47" />
            <p>Stylish Jacket</p>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38" />
            <p>Casual Wear</p>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c" />
            <p>Modern Outfit</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;