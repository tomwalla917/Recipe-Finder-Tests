import { GraphQLError } from 'graphql';
import { RecipeModel } from './models/recipe';

type CreateRecipeInput = {
  title: string;
  cuisine: string;
  prepTimeMinutes: number;
  difficulty: string;
  slug: string;
  ingredients: string[];
};

type UpdateRecipeInput = {
  title?: string;
  cuisine?: string;
  prepTimeMinutes?: number;
  difficulty?: string;
  slug?: string;
  ingredients?: string[];
};

export const resolvers = {
  Query: {
    recipes: async () => {
      return RecipeModel.find();
    },
    recipe: async (_parent: unknown, args, options) => {
      //use the model to find the record by id
      return RecipeModel.findOne({ _id: args.id });
    },
  },
  Mutation: {
    createRecipe: async (_parent: unknown, args: { input: CreateRecipeInput }) => {
      return RecipeModel.create(args.input);
    },
    updateRecipe: async (
      _parent: unknown,
      args: { id: string; input: UpdateRecipeInput },
    // ) => {
    //   return RecipeModel.findByIdAndUpdate(args.id, args.input, {
    //     new: true,
    //     runValidators: true
    //   });

    // },
    ) => {
      const updated = await RecipeModel.findByIdAndUpdate(args.id, args.input, {
        new: true,
        runValidators: true,
      });

      if (!updated) {
        throw new GraphQLError('Recipe not found', {
          extensions: {
            code: 'NOT_FOUND',
          },
        });
      }

      return updated;
    },
    deleteRecipe: async (
      _parent: unknown,
      args: { id: string},
    ) => {
      return RecipeModel.findByIdAndDelete(args.id);
      
    },
  },
};
