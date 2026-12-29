import React, { useEffect, useState } from 'react';
import './Blog.css'
import { useParams } from 'react-router-dom';
import { fetchBlogDetailsCompany } from '../../../api/ExtraApi';
import { BASE_URL } from '../../../utils/constants';

function BlogDetails() {
  const { id } = useParams();
  const [blogDetails, setBlogDetails] = useState({})
  const [related, setRelated] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      try {
        const response = await fetchBlogDetailsCompany(id);
        setBlogDetails(response?.data);
        setRelated(response?.releted)
        setLoading(false);
      } catch (err) {
        setError('Failed to load blog posts. Please try again later.');
        setLoading(false);
      }
    };
    loadPosts();
  }, [id]);

  console.log("related", related)

  return (
    <>
      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="/assets/images/banner-02.jpg" alt="" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>Blogs Details</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main Blog Content */}
      <main className="main-content single-post d-block">
        <div className="container">
          <article className="post">
            <div className="post-header">
              <div className="post-image">
                <img
                  src={`${BASE_URL}/${blogDetails?.img}`}
                  alt={blogDetails?.title}
                />
              </div>
              <h1 className="post-title">{blogDetails?.title}</h1>
              <p>{blogDetails?.postdate}</p>
            </div>
            <div className="container my-5">
              <div className="row">
                {/* Left Column: Main Blog Post */}
                <div className="col-lg-8">
                  <div className="post-content">
                    <p>{blogDetails?.desc}</p>
                  </div>
                </div>

                {/* Right Column: Related Posts */}
                <div className="col-lg-4">
                  <div className="related-posts-container">
                    <div className="card">
                      <div className="card-body p-3">
                        <h5 className="card-title">You May Also Like</h5>
                        <div className="related-posts-scroll">
                          {related?.length > 0 ? (
                            related.map((item) => (
                              <div className="card recent_post mb-3" key={item.id}>
                                <img 
                                  src={`${BASE_URL}/${item.img}`} 
                                  className="card-img-top" 
                                  alt={item.title} 
                                  height={50} 
                                  width={50} 
                                />
                                <div className="card-body p-2">
                                  <h6 className="card-title mb-1">{item.title}</h6>
                                  <p className="card-text">
                                    <small className="text-muted">{item.postdate}</small>
                                  </p>
                                </div>
                              </div>
                            ))
                          ) : (
                            <p>No related posts available.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}

export default BlogDetails;