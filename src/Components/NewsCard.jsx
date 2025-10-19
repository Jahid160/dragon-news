import React from "react";
// import { FaRegEye, FaStar } from "react-icons/fa";
// import { BsShare } from "react-icons/bs";
import moment from "moment";
import { FaRegBookmark, FaRegEye, FaStar } from "react-icons/fa";
import { BsShare } from "react-icons/bs";

const NewsCard = ({ news }) => {
  console.log(news);
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  return (
    <div className="card bg-base-100 shadow-xl  rounded-2xl">
      {/* Header */}
      <div className="flex bg-base-200 items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-gray-800">{author.name}</h2>
            <p className="text-sm text-gray-500">
              {moment(author.published_date).format("YYYY-MM-DD")}
            </p>
          </div>
        </div>
        <button className="flex gap-2">
          <FaRegBookmark></FaRegBookmark>
          <BsShare className="text-gray-500 cursor-pointer text-lg" />

        </button>
      </div>

      {/* Body */}
      <div className="px-4 pt-3">
        <h1 className="text-lg font-bold text-gray-900 leading-tight mb-2">
          {title}
        </h1>
        <figure>
          <img
            src={thumbnail_url}
            alt={title}
            className="rounded-xl w-full object-cover h-48"
          />
        </figure>
        <p className="text-gray-600 mt-3 text-sm">
          {details.length > 250 ? (
            <>
              {details.slice(0, 250)}...
              <span className="text-blue-600 font-medium cursor-pointer ml-1">
                Read More
              </span>
            </>
          ) : (
            details
          )}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t mt-3 text-sm text-gray-600">
        <div className="flex items-center gap-1 text-orange-500">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`${i < rating.number ? "text-orange-500" : "text-gray-300"}`}
            />
          ))}
          <span className="ml-1 text-gray-700">{rating.number}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
