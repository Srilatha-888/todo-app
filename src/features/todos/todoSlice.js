import { createSlice } from "@reduxjs/toolkit";
import { validateNewTodo, validateUpdatedTodo } from "../../validation/todoValidation";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    error: null
  },
  reducers: {
    addTodo: {
      reducer(state, action) {
        const { id, text } = action.payload;
        const validation = validateNewTodo({ text }, state.items);
        
        if (!validation.isValid) {
          state.error = validation.message;
          return;
        }
        
        state.items.push({
          id,
          text: validation.value.text.trim(),
          completed: false
        });
        state.error = null;
      },
      prepare(text) {
        return {
          payload: {
            id: Date.now(),
            text: text.trim()
          }
        };
      }
    },
    updateTodo: {
      reducer(state, action) {
        const { id, text } = action.payload;
        const todoIndex = state.items.findIndex(todo => todo.id === id);
        
        if (todoIndex === -1) {
          state.error = 'Todo not found';
          return;
        }
        
        const validation = validateUpdatedTodo({ text }, id, state.items);
        
        if (!validation.isValid) {
          state.error = validation.message;
          return;
        }
        
        state.items[todoIndex].text = validation.value.text.trim();
        state.error = null;
      },
      prepare(id, text) {
        return {
          payload: {
            id,
            text: text.trim()
          }
        };
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    clearError: (state) => {
      state.error = null;
    }
  },
});

export const { addTodo, updateTodo, deleteTodo, toggleTodo, clearError } = todoSlice.actions;

export const selectTodos = (state) => state.todos.items;
export const selectError = (state) => state.todos.error;

export default todoSlice.reducer;
