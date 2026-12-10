export const ADMIN_ROUTES = {
  home: "/admin",

  optionSets: {
    list: "/admin/option-sets",
    options: (id: number) => `/admin/option-sets/${id}`,
  },

  categories: {
    list: "/admin/categories",
    specifications: (id: number) => `/admin/categories/${id}`,
  },
};
