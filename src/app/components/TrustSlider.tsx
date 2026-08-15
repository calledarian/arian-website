"use client";

import { Box, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { PARTNERS, TRUST_SUMMARY } from "../data/partners";

import "swiper/css";
import "swiper/css/pagination";

export default function TrustSlider() {
  const slides = PARTNERS.length < 6 ? [...PARTNERS, ...PARTNERS] : PARTNERS;

  return (
    <Box>
      <Box
        sx={{
          "& .swiper": {
            width: "100%",
            pb: 5,
          },
          "& .swiper-pagination-bullet": {
            bgcolor: "var(--tech-color)",
            opacity: 0.35,
          },
          "& .swiper-pagination-bullet-active": {
            bgcolor: "var(--accent-orange)",
            opacity: 1,
          },
        }}
      >
        <Swiper
          modules={[Autoplay, Pagination]}
          loop
          grabCursor
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            600: { slidesPerView: 3, spaceBetween: 24 },
            900: { slidesPerView: 4, spaceBetween: 28 },
          }}
        >
          {slides.map((partner, index) => {
            const invertOn = partner.invertOn ?? "dark";
            const invertLight = invertOn === "light";

            const content = partner.logo ? (
              <Box
                component="img"
                src={partner.logo}
                alt={partner.name}
                sx={{
                  maxHeight: 56,
                  maxWidth: "100%",
                  width: "auto",
                  objectFit: "contain",
                  filter: invertLight
                    ? "grayscale(1) invert(1)"
                    : "grayscale(1)",
                  opacity: 0.8,
                  transition: "opacity 0.2s ease, filter 0.2s ease",
                  '[data-theme="dark"] &': {
                    filter: invertLight
                      ? "grayscale(1)"
                      : "grayscale(1) invert(1)",
                  },
                }}
              />
            ) : (
              <Typography
                className="mono"
                sx={{
                  fontSize: { xs: "13px", md: "14px" },
                  fontWeight: 700,
                  color: "var(--deep-blue)",
                  letterSpacing: "0.02em",
                  textAlign: "center",
                  opacity: 0.8,
                }}
              >
                {partner.name}
              </Typography>
            );

            return (
              <SwiperSlide key={`${partner.id}-${index}`}>
                <Box
                  component={partner.href ? "a" : "div"}
                  {...(partner.href
                    ? {
                        href: partner.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": partner.name,
                      }
                    : {})}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 100,
                    px: 2.5,
                    border: "1px solid var(--border-color)",
                    background: "var(--background)",
                    textDecoration: "none",
                    transition: "border-color 0.2s ease, background 0.2s ease",
                    "&:hover": {
                      borderColor: "var(--accent-orange)",
                      background: "var(--grid-color)",
                      "& img": {
                        filter: invertLight ? "grayscale(0) invert(1)" : "grayscale(0)",
                        opacity: 1,
                      },
                      "& .MuiTypography-root": {
                        opacity: 1,
                        color: "var(--accent-orange)",
                      },
                    },
                    '[data-theme="dark"] &:hover img': {
                      filter: invertLight
                        ? "grayscale(0)"
                        : "grayscale(0) invert(1)",
                    },
                  }}
                >
                  {content}
                </Box>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Box>

      <Typography
        sx={{
          mt: 1,
          maxWidth: 640,
          fontSize: "15px",
          lineHeight: 1.7,
          color: "var(--tech-color)",
        }}
      >
        {TRUST_SUMMARY}
      </Typography>
    </Box>
  );
}
