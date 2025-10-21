import React from 'react'

function Pagination({ totalProducts, productPerPage, setCurrentPage, currentPage}) {

    let pages = []

    for (let i = 1; i <= Math.ceil(totalProducts / productPerPage); i++) {
        pages.push(i)
    }

    const handlePrev = () => {
        if (currentPage > 1){
            setCurrentPage(currentPage - 1)
        }
    }
    
    const handleNext = () => {
        if (currentPage < pages.length){
            setCurrentPage(currentPage + 1)
        }
    }

    return (
        <>
            <div className='d-flex align-items-center justify-content-center my-3'>
                <button className='btn border shadow me-2' onClick={handlePrev} disabled={currentPage == 1}><i className="fa-solid fa-angle-left"></i></button>
                {
                    pages.length > 0 &&
                    pages.map(page => (
                        <button onClick={() => setCurrentPage(page)} className={`btn btn-secondary me-2 ${currentPage == page ? 'active' : ''}`}>{page}</button>
                    ))
                }
                <button className='btn border shadow' onClick={handleNext} disabled={currentPage == pages.length}><i className="fa-solid fa-angle-right"></i></button>
            </div>
        </>
    )
}

export default Pagination