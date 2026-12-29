import React, { useState, useEffect } from 'react';
import {
  FaUser,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../../utils/constants';
import { fetchBlogCompany } from '../../api/ExtraApi';
const DEFAULT_IMAGE = '/assets/images/property-box-1.jpg'; // Default image path

const Blog = () => {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6); // Number of posts per page
  const [totalPosts, setTotalPosts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blog posts when component mounts
  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      try {
        const data = await fetchBlogCompany();
        // Ensure images use BASE_URL and fallback to DEFAULT_IMAGE
        // console.log("fetchBlogCompany", data);
        const formattedData = data.map(post => ({
          ...post,
          image: post.img ? `${BASE_URL}/${post.img}` : DEFAULT_IMAGE
        }));
        setBlogPosts(formattedData);
        setTotalPosts(formattedData.length);
        setLoading(false);
      } catch (err) {
        setError('Failed to load blog posts. Please try again later.');
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  // Calculate pagination details
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle navigation to individual post
  const handleViewPost = (id) => {
    navigate(`/blog/${id}`);
  };

  // Generate pagination numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div>
      {/* Inline CSS for post-excerpt truncation */}
      <style>
        {`
          .post-excerpt {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        `}
      </style>

      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="/assets/images/banner-02.jpg" alt="" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>Blogs</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* Banner Section End */}

      <main className="main-content">
        <div className="container">
          {/* <div className="heading">
            <div className="heading_style">
              <span className="span_text">
                <span>Most Exclusive</span>
              </span>
              <h2 className="text-uppercase">Client Review</h2>
            </div>
            <p className="max_w_p">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis blanditiis ea
              dolore mollitia, facere, dignissimos, ab et nemo incidunt rem ratione officia magni officiis illum
              hic velit enim illo aliquid?
            </p>
          </div> */}

          {loading && <div className="text-center my-5">Loading...</div>}
          {error && <div className="text-center my-5 text-danger">{error}</div>}

          {!loading && !error && (
            <section className="blog-grid mt-5">
              {currentPosts.map((post) => (
                <article key={post.id} className="post-card" onClick={() => handleViewPost(post.id)}>
                  <div className="post-image">
                    <img src={post.image} alt="Post" />
                    {/* <div className="post-category">{post.tags}</div> */}
                  </div>
                  <div className="post-content">
                   <h3 className="post_title">{post.title}</h3>
                    <p className="post-excerpt">{post.desc}</p>
                    <div className="post-meta">
                      {/* <span className="author"><FaUser /> {post.author}</span> */}
                      <span className="date"><FaCalendarAlt /> {post.postdate}</span>
                    </div>
                    <button className="read-more" onClick={() => handleViewPost(post.id)}>Read More</button>
                  </div>
                </article>
              ))}
            </section>
          )}

          {/* Pagination */}
          {!loading && !error && totalPosts > 0 && (
            <div className="pagination">
              <a
                href="#"
                className={`page-nav ${currentPage === 1 ? 'disabled' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) handlePageChange(currentPage - 1);
                }}
              >
                <FaChevronLeft /> Previous
              </a>
              {pageNumbers.map((number) => (
                <a
                  key={number}
                  href="#"
                  className={`page-number ${currentPage === number ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(number);
                  }}
                >
                  {number}
                </a>
              ))}
              <a
                href="#"
                className={`page-nav ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) handlePageChange(currentPage + 1);
                }}
              >
                Next <FaChevronRight />
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Blog;