import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { todoSchema } from '../validation/todoValidation';

const TodoForm = ({ 
  initialText = '', 
  handleSubmit, 
  isEditing, 
  onCancel,
  error 
}) => {
  return (
    <Formik
      initialValues={{ text: initialText }}
      validationSchema={todoSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        handleSubmit(values.text);
        if (!isEditing) {
          resetForm();
        }
        setSubmitting(false);
      }}
      enableReinitialize
    >
      {({ isSubmitting, errors, touched }) => (
        <Form className="todo-form">
          <div className="form-group">
            <Field
              name="text"
              type="text"
              className={`form-input ${(errors.text && touched.text) || error ? 'error' : ''}`}
              placeholder={isEditing ? "Edit your task..." : "Enter a task..."}
              autoFocus={isEditing}
              disabled={isSubmitting}
              aria-label={isEditing ? "Edit task" : "Add new task"}
            />
            <ErrorMessage 
              name="text" 
              component="div" 
              className="error-message" 
              aria-live="assertive"
            />
            {error && !errors.text && (
              <div className="error-message" aria-live="assertive">
                {error}
              </div>
            )}
          </div>
          <div className="form-actions">
            {isEditing && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
            )}
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isEditing ? 'Update' : 'Add'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default TodoForm;