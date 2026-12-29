import React from 'react'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const BannerCarausel = () => {
    const settings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 500,
        dots: false,
        arrows: false,
        infinite: true,
        fade: true,
        responsive: [
            {
                breakpoint: 586,
                settings: {
                    dots: false,
                },
            },
        ],
    };
    return (
        <section className="position-relative">
            <div className="main_banner ">
                <Slider className="main_banner_slider" {...settings}>
                    <div className="elements">
                        <figure>
                            <img src="/assets/images/banner-01.jpg" alt="Banner 1" />
                        </figure>
                    </div>
                    <div className="elements">
                        <figure>
                            <img src="/assets/images/banner-02.jpg" alt="Banner 2" />
                        </figure>
                    </div>
                </Slider>
            </div>
        </section>
    )
}

export default BannerCarausel
