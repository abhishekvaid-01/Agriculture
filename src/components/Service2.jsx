import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function Service2() {
  const services = [
    { title: 'Planting', img: 'assets/img/img_sq_1.jpg' },
    { title: 'Mulching', img: 'assets/img/img_sq_3.jpg' },
    { title: 'Watering', img: 'assets/img/img_sq_8.jpg' },
    { title: 'Fertilizing', img: 'assets/img/img_sq_4.jpg' },
    { title: 'Harvesting', img: 'assets/img/img_sq_5.jpg' },
    { title: 'Mowing', img: 'assets/img/img_sq_6.jpg' },
    { title: 'Seeding Plants', img: 'assets/img/img_sq_8.jpg' }
  ];

  return (
    <section id="services-2" className="services-2 section dark-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Services</h2>
        <p>Necessitatibus eius consequatur</p>
      </div>
      <div className="container">
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={30}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {services.map((service, idx) => (
            <SwiperSlide key={idx}>
              <div className="service-item">
                <div className="service-item-contents">
                  <a href="#">
                    <span className="service-item-category">We do</span>
                    <h2 className="service-item-title">{service.title}</h2>
                  </a>
                </div>
                <img src={service.img} alt={service.title} className="img-fluid" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Service2;
