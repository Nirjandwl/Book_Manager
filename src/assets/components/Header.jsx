import React, { useState } from "react";
import { Trash, SquarePen } from "lucide-react";

const Header = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      name: "The Great Gatsby",
      price: 500.5,
      writer: "John",
      year: 2020,
    },
  ]);
  const [bookname, setbookname] = useState("");
  const [price, setprice] = useState("");
  const [writer, setwriter] = useState("");
  const [year, setyear] = useState("");
  const [btnToggle, setbtnToggle] = useState(null)

  const handleNameChange = (event) => {
    setbookname(event.target.value);
  };
  const handlePriceChange = (event) => {
    setprice(event.target.value);
  };
  const handleWriterChange = (event) => {
    setwriter(event.target.value);
  };
  const handleYearChange = (event) => {
    setyear(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if(btnToggle === null){
        {
            let prepareBook = [
      ...books,
      {
        id: books.length + 1,
        name: bookname,
        price: price,
        writer: writer,
        year: year,
      },
    ];
    setBooks(prepareBook);
    }
    }
    else {
        let match = books.find((ele)=>{
            return btnToggle.id===ele.id
        })
        match.name=bookname
        match.price=price
        match.writer=writer
        match.year=year
        setBooks([...books])
    }
    reset()
  };
  const reset = ()=>{
    setbookname("")
    setprice("")
    setwriter("")
    setyear("")
    setbtnToggle(null)
  }
  const handleEdit=(td)=>{
    setbtnToggle(td)
    setbookname(td.name)
    setprice(td.price)
    setwriter(td.writer)
    setyear(td.year)
  }
  const handleDelete = (id) => {
    let shouldDelete = window.confirm(
      "Are you sure you want to delete this todo?",
    );
    if (shouldDelete) {
      {
        let matchedIndex = books.findIndex((t)=>{
            return(
                id===t.id
            )
        })
        let updateBook = [...books]
        updateBook.splice(matchedIndex,1)
        setBooks(updateBook)
      }
    }
  };
  return (
    <div className="font-[serif]">
      <h1 className="text-[40px] ml-6 ">My Library</h1>
      <div className="flex justify-center">
        <form
          className="flex flex-col justify-center items-center w-fit p-8 bg-[#ffff] "
          onSubmit={handleSubmit}
        >
          <div className="flex justify-center flex-wrap gap-8 ">
            <label className="flex flex-col" htmlFor="book-name">
              Name:
              <input
                className="border-1"
                value={bookname}
                onChange={handleNameChange}
                id="book-name"
                type="text"
                placeholder=" Enter Book Name"
                required
              />
            </label>
            <label className="flex flex-col" htmlFor="book-price">
              Price:
              <input
                className="border-1"
                value={price}
                onChange={handlePriceChange}
                id="book-price"
                type="number"
                placeholder=" Enter Book Price"
                required
              />
            </label>
            <label className="flex flex-col" htmlFor="book-writer">
              Writer:
              <input
                className="border-1"
                value={writer}
                onChange={handleWriterChange}
                id="book-writer"
                type="text"
                placeholder=" Enter Book Writer"
                required
              />
            </label>
            <label className="flex flex-col" htmlFor="book-year">
              Year:
              <input
                className="border-1"
                value={year}
                onChange={handleYearChange}
                id="book-year"
                type="number"
                min={1000}
                max={2027}
                placeholder=" Eg:2021"
                required
              />
            </label>
          </div>
          { btnToggle != null ?<button className="bg-[black] text-[#ffff] p-2 mt-6" type="submit">
            Edit Book
          </button>:<button className="bg-[black] text-[#ffff] p-2 mt-6" type="submit">
            Add Book
          </button>}
        </form>
      </div>
      <h1 className="text-[40px] ml-6 ">Books Collection</h1>
      <div className="flex justify-center flex-wrap gap-12">
        {books.map((ele) => {
          return (
            <div
              className="flex flex-col bg-[#ffff] w-[300px] p-8 border-1"
              key={`${ele.id}-${ele.name}`}
            >
              <div className="flex justify-between items-center">
                <h6 className="text-[20px]">{ele.name}</h6>
                <h6 className="font-bold text-[18px]">${ele.price}</h6>
              </div>
              <p className="text-[18px] text-[#767272fa]">{ele.writer}</p>
              <div className="flex  justify-between">
                <p className="text-[18px] text-[#767272fa]">{ele.year} AD</p>
                <div className="flex gap-4">
                  <Trash onClick={()=>handleDelete(ele.id)} className="size-5 cursor-pointer" />
                  <SquarePen onClick={()=>handleEdit(ele)} className="size-5 cursor-pointer" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Header;
