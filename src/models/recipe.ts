import mongoose, { InferSchemaType, model, Schema } from 'mongoose';

const recipeSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      minlength: [3, 'Title must be at least 3 characters'],
      trim: true,
    },
    cuisine: {
      type: String,
      required: [true, 'cuisine is required'],
      minlength: [3, 'cuisine must be at least 3 characters'],
      trim: true,
    },
    prepTimeMinutes: {
      type: Number,
      min: [1, 'Prep time must be more than one minute'],
      max: [100, 'No one will make a recipe that takes this long.'],
      required: [true, 'Release year is required'],
    },
    difficulty: {
      type: String,
      trim: true,
      enum: {
        values: ['Easy', 'Medium', 'Hard'],
        message: 'difficulty must be Easy, Medium, or Hard',
      },
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    ingredients: {
      type: [String],
      required: true,
      validate: {
        validator: (arr: string[]) => arr.length > 0,
        message: 'At least one ingredient is required',
      },
    },
  },
  {
    timestamps: true,
  },
);

export type Recipe = InferSchemaType<typeof recipeSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const RecipeModel = model('Recipe', recipeSchema);
