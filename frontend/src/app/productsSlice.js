import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:3333";

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/categories/all`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products/all`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  "products/fetchProductsByCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/categories/${categoryId}`);
      return {
        category: response.data.category,
        products: response.data.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error products loading"
      );
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products/${id}`);
      const product = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

      return product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  products: [],
  categories: [],
  categoryTitle: "",
  saleItems: [],
  productDetail: null,
  carts: [],
  favorites: [],
  compare: [],
  loading: false,
  loadingCategories: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id } = action.payload;
      const existing = state.carts.find((item) => item.id === id);
      if (!existing) {
        const product = state.products.find((p) => p.id === id);
        if (product) {
          state.carts.push({ ...product, quantity: 1 });
        }
      }
    },
    removeCart: (state, action) => {
      state.carts = state.carts.filter((item) => item.id !== action.payload.id);
    },
    clearCart: (state) => {
      state.carts = [];
    },
    addToFav: (state, action) => {
      const { id } = action.payload;
      const exists = state.favorites.find((item) => item.id === id);
      if (!exists) {
        const product = state.products.find((p) => p.id === id);
        if (product) {
          state.favorites.push(product);
        }
      }
    },
    removeFav: (state, action) => {
      state.favorites = state.favorites.filter(
        (item) => item.id !== action.payload.id
      );
    },
    addToCompare: (state, action) => {
      const { id } = action.payload;
      const exists = state.compare.find((item) => item.id === id);
      if (!exists) {
        const product = state.products.find((p) => p.id === id);
        if (product) {
          state.compare.push(product);
        }
      }
    },
    delCompare: (state, action) => {
      state.compare = state.compare.filter(
        (item) => item.id !== action.payload.id
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        state.saleItems = action.payload.filter(
          (product) =>
            product.discont_price && product.discont_price < product.price
        );
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.categoryTitle = action.payload.category.title;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.productDetail = action.payload;
        state.loading = false;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchCategories.pending, (state) => {
        state.loadingCategories = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loadingCategories = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loadingCategories = false;
        state.error = action.payload;
      });
  },
});

export const {
  addToCart,
  removeCart,
  clearCart,
  addToFav,
  removeFav,
  addToCompare,
  delCompare,
} = productsSlice.actions;

export default productsSlice.reducer;
