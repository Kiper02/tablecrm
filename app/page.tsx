'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Sparkles, MapPin } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {formSchema, FormValues} from "@/shared/schemas/form-schema";



export default function Home() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState('main');

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema as any),
        defaultValues: {
            name: '',
            description_short: '',
            description_long: '',
            code: '',
            unit: '',
            category: '',
            marketplace_price: 0,
            chatting_percent: 4,
            address: '',
            seo_title: '',
            seo_description: '',
            seo_keywords: [],
        },
    });

    const generateSeo = () => {
        const name = form.getValues('name');
        if (name) {
            form.setValue('seo_title', name);
            form.setValue('seo_description', `Купить ${name} по выгодной цене`);
            form.setValue('seo_keywords', [name, 'купить', 'цена']);
        }
    };

    const onSubmit = async (data: FormValues) => {
        setLoading(true);
        try {
            const payload = [{
                name: data.name,
                type: 'product',
                description_short: data.description_short,
                description_long: data.description_long || '',
                code: data.code,
                unit: parseInt(data.unit),
                category: parseInt(data.category),
                cashback_type: 'lcard_cashback',
                seo_title: data.seo_title || data.name,
                seo_description: data.seo_description || data.description_short,
                seo_keywords: data.seo_keywords || [data.name, 'товар'],
                global_category_id: 127,
                marketplace_price: data.marketplace_price,
                chatting_percent: data.chatting_percent || 4,
                address: data.address || '',
                latitude: 55.7711953,
                longitude: 49.1021179,
            }];

            const response = await fetch(
                'https://app.tablecrm.com/api/v1/nomenclature/?token=af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                }
            );

            if (response.ok) {
                setSuccess(true);
                form.reset();
                setTimeout(() => setSuccess(false), 3000);
            } else {
                const errorText = await response.text();
                console.error('API Error:', errorText);
                alert(`Ошибка ${response.status}: ${errorText}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при отправке');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container mx-auto py-10 px-4 h-screen">
            <Card className="max-w-3xl mx-auto border border-gray-200 shadow-sm">
                <CardHeader className="bg-white border-b border-gray-100">
                    <CardTitle className="text-lg text-gray-900">Создание карточки товара</CardTitle>
                </CardHeader>
                <CardContent className="bg-white pt-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-6 bg-gray-100 p-1">
                            <TabsTrigger
                                value="main"
                                className="text-gray-700 data-[state=active]:bg-[#2965CC] data-[state=active]:text-white"
                            >
                                Основное
                            </TabsTrigger>
                            <TabsTrigger
                                value="seo"
                                className="text-gray-700 data-[state=active]:bg-[#2965CC] data-[state=active]:text-white"
                            >
                                SEO
                            </TabsTrigger>
                            <TabsTrigger
                                value="additional"
                                className="text-gray-700 data-[state=active]:bg-[#2965CC] data-[state=active]:text-white"
                            >
                                Дополнительно
                            </TabsTrigger>
                        </TabsList>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <TabsContent value="main" className="space-y-4">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">Название товара</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Введите название"
                                                        className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="code"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-gray-700">Артикул</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Например: ART-123"
                                                            className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="unit"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-gray-700">Единица измерения</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black">
                                                                <SelectValue placeholder="Выберите" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="116" className="text-black">шт</SelectItem>
                                                            <SelectItem value="117" className="text-black">кг</SelectItem>
                                                            <SelectItem value="118" className="text-black">л</SelectItem>
                                                            <SelectItem value="119" className="text-black">м</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="description_short"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">Краткое описание</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Кратко опишите товар"
                                                        className="resize-none border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="description_long"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">Полное описание</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Подробное описание товара"
                                                        className="min-h-[120px] border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </TabsContent>

                                <TabsContent value="seo" className="space-y-4">
                                    <div className="flex justify-end mb-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={generateSeo}
                                            className="border-gray-200 hover:bg-gray-50 text-black"
                                        >
                                            <Sparkles className="mr-2 h-4 w-4" />
                                            Сгенерировать SEO
                                        </Button>
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="seo_title"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">SEO заголовок</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Заголовок для поисковиков"
                                                        className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="seo_description"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">SEO описание</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Описание для поисковиков"
                                                        className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="seo_keywords"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">Ключевые слова</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="через запятую"
                                                        className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                        value={field.value?.join(', ') || ''}
                                                        onChange={(e) => field.onChange(e.target.value.split(',').map((s: string) => s.trim()))}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </TabsContent>

                                <TabsContent value="additional" className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="marketplace_price"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-gray-700">Цена</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            placeholder="0"
                                                            className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                            value={field.value}
                                                            onChange={e => field.onChange(Number(e.target.value))}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="category"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-gray-700">Категория</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger className="border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black">
                                                                <SelectValue placeholder="Выберите категорию" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="2477" className="text-black">Электроника</SelectItem>
                                                            <SelectItem value="2478" className="text-black">Одежда</SelectItem>
                                                            <SelectItem value="2479" className="text-black">Дом и сад</SelectItem>
                                                            <SelectItem value="2480" className="text-black">Спорт</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="address"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700">Адрес</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                                        <Input
                                                            className="pl-9 border-gray-200 focus:border-[#2965CC] focus:ring-[#2965CC] text-black"
                                                            placeholder="Адрес точки продаж"
                                                            {...field}
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </TabsContent>

                                {success && (
                                    <Alert className="border-green-500 bg-green-50">
                                        <AlertDescription className="text-green-600">
                                            Товар успешно создан!
                                        </AlertDescription>
                                    </Alert>
                                )}

                                <div className="flex justify-end gap-4 pb-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => form.reset()}
                                        className="border-gray-200 hover:bg-gray-50 text-black"
                                    >
                                        Очистить
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-[#2965CC] hover:bg-[#1e4f9e] text-white rounded-lg"
                                    >
                                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Создать товар
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </Tabs>
                </CardContent>
            </Card>
        </main>
    );
}