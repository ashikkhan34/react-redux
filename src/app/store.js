import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../fetaures/books/BooksSlice";
import userReducer from '../fetaures/Users/usersSlice'

const store = configureStore({
  reducer: {
    booksReducer: booksReducer,
    users:userReducer,
  },
});

export default store;
