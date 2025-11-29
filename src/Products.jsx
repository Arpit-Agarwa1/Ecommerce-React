import React from "react";

export default function Products({ data }) {
  return (
    <div>
      <div className="container">
        {data.map((obj) => {
          return (
            <div className="box" key={obj.id}>
              <div className="title">
                <h3>{obj.title}</h3>
              </div>
              <div className="image">
                <img src={obj.image} alt="" />
              </div>
              <div className="price">{obj.price}</div>
              <div className="description">{obj.description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
