import * as yup from 'yup';

export const todoSchema = (existingTodos = []) => {
  return yup.object().shape({
    text: yup
      .string()
      .required('Task cannot be empty')
      .max(255, 'Task cannot be longer than 255 characters')
      .trim()
      .test(
        'unique',
        'This task already exists',
        function(value) {
          if (!value) return true;
          const trimmedValue = value.trim().toLowerCase();
          return !existingTodos.some(todo => 
            todo.text.toLowerCase() === trimmedValue
          );
        }
      )
  });
};

export const validateNewTodo = (data, existingTodos = []) => {
  try {
    const schema = todoSchema(existingTodos);
    const value = schema.validateSync(data, { abortEarly: false });
    return { 
      isValid: true, 
      value,
      message: null 
    };
  } catch (error) {
    return { 
      isValid: false, 
      value: data,
      message: error.errors[0] || 'Validation failed'
    };
  }
};

export const validateUpdatedTodo = (data, currentId, existingTodos = []) => {
  try {
    const schema = yup.object().shape({
      text: yup
        .string()
        .required('Task cannot be empty')
        .max(255, 'Task cannot be longer than 255 characters')
        .trim()
        .test(
          'unique',
          'This task already exists',
          function(value) {
            if (!value) return true; 
            const trimmedValue = value.trim().toLowerCase();
            return !existingTodos.some(todo => 
              todo.id !== currentId && 
              todo.text.toLowerCase() === trimmedValue
            );
          }
        )
    });

    const value = schema.validateSync(data, { abortEarly: false });
    return { 
      isValid: true, 
      value,
      message: null 
    };
  } catch (error) {
    return { 
      isValid: false, 
      value: data,
      message: error.errors[0] || 'Validation failed'
    };
  }
};