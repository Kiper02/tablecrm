import * as z from "zod";

export const formSchema = z.object({
    name: z.string().min(3, 'Минимум 3 символа'),
    description_short: z.string().min(10, 'Минимум 10 символов'),
    description_long: z.string().optional(),
    code: z.string().min(1, 'Артикул обязателен'),
    unit: z.string().min(1, 'Выберите единицу измерения'),
    category: z.string().min(1, 'Выберите категорию'),
    marketplace_price: z.number().min(0, 'Цена должна быть положительной'),
    chatting_percent: z.number().min(0).max(100).optional(),
    address: z.string().optional(),
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
    seo_keywords: z.array(z.string()).optional(),
});

export type FormValues = z.infer<typeof formSchema>;