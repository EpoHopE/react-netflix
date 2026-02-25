import axios from '../api/axios';
import React, { useEffect, useState} from "react";
import './Row.css'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import MovieModal from './MovieModal';
import {Navigation, Pagination, Scrollbar, A11y} from 'swiper/modules';
import {Swiper, SwiperSlide} from 'swiper/react'

export default function Row({isLargeRow, title, id, fetchURL}) {
    const [movies, setMovies] = useState([])
    const [modalOpen, setModalOpen] = useState(false)
    const [movieSelected, setMovieSelected] = useState({})
    useEffect(() => {
        const fetchMovieData = async () => {
            const request = await axios.get(fetchURL)
            console.log(request)
            setMovies(request.data.results)
    }
        fetchMovieData();
    }, [fetchURL])

    const handleClick =(movie) =>{
        setModalOpen(true)
        setMovieSelected(movie)
    }
  return (
    <section className='row'>
        <h2>{title}</h2>
        <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        breakpoints={{
            1378:{
                slidesPerView:6,
                slidesPerGroup:6,
            },
            998:{
                slidesPerView:5,
                slidesPerGroup:5,
            },
            625:{
                slidesPerView:4,
                slidesPerGroup:4,
            },
            0:{
                slidesPerView:3,
                slidesPerGroup:3,
            }
        }}
        >
        {/* <div className='slider'>
            <div className='slider__arrow-left'>
                <span className='arrow' onClick={() => {
                    document.getElementById(id).scrollLeft -= window.innerWidth - 80
                }}>{"<"}</span>
            </div> */}
            <div id = {id} className='row__posters'>
                {movies.map((movie) => (
                    <SwiperSlide key = {movie.id}>
                    <img
                    className={`row__poster ${isLargeRow && 'row__posterLarge'}`}
                    src={`https://image.tmdb.org/t/p/original/${isLargeRow ? movie.poster_path: movie.poster}`}
                    alt={movie.name}
                    onClick={() => handleClick(movie)}
                    />
                    </SwiperSlide>
                ))}
            </div>
            {/* <div className='slider__arrow-right'>
                <span className='arrow' onClick={() => {
                    document.getElementById(id).scrollLeft += window.innerWidth - 80
                }}>{'>'}</span>
            </div> */}
        {/* </div> */}
        </Swiper>
        {
            modalOpen && (
                <MovieModal
                    {...movieSelected}
                    setModalOpen = {setModalOpen}
                />
            )
        }

    </section>
  )
}
