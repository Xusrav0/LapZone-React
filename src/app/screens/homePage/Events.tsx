import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react"; // @ts-ignore
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import { plans } from "../../../lib/data/plans";

SwiperCore.use([Autoplay, Navigation, Pagination]);

export default function Events() {
  return (
    <section className="new-products-frame events-frame">
      <Container maxWidth="lg">
        <Stack className="products-main">
          <Box className="products-header">
            <Box className="products-heading">
              <span className="products-eyebrow">LAPZONE</span>
              <h2>
                Deals & <span>Events</span>
              </h2>
            </Box>
          </Box>

          <Swiper
            className="events-slider"
            slidesPerView={1}
            spaceBetween={24}
            loop={true}
            breakpoints={{
              700: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{ prevEl: ".events-prev", nextEl: ".events-next" }}
            pagination={{ el: ".events-dots", clickable: true }}
          >
            {plans.map((event) => (
              <SwiperSlide key={event.title}>
                <article className="event-card">
                  <img src={event.img} alt={event.title} />
                  <div className="event-body">
                    <span className="event-date">{event.date}</span>
                    <h3>{event.title}</h3>
                    <p>{event.desc}</p>
                    <Link to="/products" className="event-button">
                      Shop now
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <Box className="events-controls">
            <button className="events-prev" aria-label="Previous event">
              ←
            </button>
            <div className="events-dots" />
            <button className="events-next" aria-label="Next event">
              →
            </button>
          </Box>
        </Stack>
      </Container>
    </section>
  );
}
