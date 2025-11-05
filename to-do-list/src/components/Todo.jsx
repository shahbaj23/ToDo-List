import React from "react";

export default function Todo() {
  return (
    <div className="w-full h-screen rounded-[10px] flex justify-center items-center">
      <div className="w-[400px] h-[500px] bg-white rounded-[10px]">
        <h1 className="text-center text-[30px] font-bold ">TO DO List</h1>
        <hr />
        <div>
            <input type="text" />
        </div>
      </div>
    </div>
  );
}
