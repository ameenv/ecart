import React from 'react'
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
            <Container>
                <div className="row">
                    <div className="col-lg-5">
                        <div className='d-flex align-items-center gap-1 fs-5 mb-5'>
                            <i className="fa-solid fa-music"></i>
                            <h5>Shopify</h5>
                        </div>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, aut maiores itaque consequatur quas tenetur possimus nihil quasi obcaecati alias explicabo iusto dolorum laudantium autem vero, temporibus quidem eaque earum?</p>
                    </div>
                    <div className="col-lg-2 d-flex flex-column">
                        <h5 className='mb-5'>Links</h5>
                        <Link className='text-secondary text-decoration-none' to={'/'}>Landing</Link>
                        <Link className='text-secondary text-decoration-none' to={'/wishlist'}>WishList</Link>
                        <Link className='text-secondary text-decoration-none' to={'/cart'}>Cart</Link>

                    </div>
                    <div className="col-lg-2 d-flex flex-column">
                        <h5 className='mb-5'>Guides</h5>
                        <Link className='text-secondary text-decoration-none' to={'/'}>React</Link>
                        <Link className='text-secondary text-decoration-none' to={'/wishlist'}>React-Bootstrap</Link>
                        <Link className='text-secondary text-decoration-none' to={'/cart'}>React-Router</Link>

                    </div>

                    <div className="col-lg-3">
                        <h5 className='mb-5'>Contact Us</h5>
                        <div className='d-flex gap-3'>
                            <input className='form-control' type="text" placeholder='Enter email' />
                            <button className='btn btn-info'><i className="fa-solid fa-arrow-right"></i></button>
                        </div>

                        <div className='d-flex align-items-center justify-content-between mt-4' >
                            <div><i className="fa-brands fa-facebook fa-xl"></i></div>
                            <div><i className="fa-brands fa-instagram fa-xl"></i></div>
                            <div><i className="fa-brands fa-twitter fa-xl"></i></div>
                            <div><i className="fa-brands fa-github fa-xl"></i></div>
                            <div><i className="fa-brands fa-linkedin fa-xl"></i></div>
                            <div><i className="fa-solid fa-phone fa-xl"></i></div>
                        </div>
                    </div>
                    <div className='text-center'>Copyright &copy; april 2025, Shopify, Built with React</div>
                </div>
            </Container>
        </>
    )
}

export default Footer