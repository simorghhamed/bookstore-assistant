import { Book, BookContent, Bookstore, RelatedContent, ScanEvent, User } from "@/generated/prisma/client";
import {
    BookContentUncheckedCreateInput,
    BookCreateInput,
    BookUncheckedCreateInput,
    BookstoreCreateInput,
    BookstoreUncheckedCreateInput,
    RelatedContentCreateManyAndReturnArgs,
    RelatedContentCreateManyInput,
    UserCreateInput
} from "@/generated/prisma/models";
import { prisma } from "@/lib/db/client";

// Book
export const findBookByIsbn = async (isbn: string)
    : Promise<Book | null> => await prisma.book.findUnique({
        where: { isbn }
    })

export const searchBookByQuery = async (query: string)
    : Promise<Book[]> => await prisma.book.findMany({
        where: {
            OR: [
                { title: { contains: query, mode: "insensitive" } },
                { author: { contains: query, mode: "insensitive" } }
            ]
        }
    })

export const createBook = async (book: BookCreateInput)
    : Promise<Book> => await prisma.book.create({
        data: book
    })

// BookContent
export const saveBookContent = async (bookId: string, content: Omit<BookContentUncheckedCreateInput, "id" | "bookId">)
    : Promise<BookContent> => await prisma.bookContent.create({
        data: {
            bookId,
            ...content
        }
    })

// RelatedContent
export const saveRelatedContent = async (bookId: string, items: Omit<RelatedContentCreateManyInput, "id" | "bookId">[])
    : Promise<RelatedContent[]> => await prisma.relatedContent.createManyAndReturn({
        data: items.map(item => ({ ...item, bookId })),
    })

// ScanEvent
export const recordScanEvent = async (bookId: string, bookstoreId: string, searchType: string)
    : Promise<ScanEvent> => await prisma.scanEvent.create({
        data: {
            bookId,
            bookstoreId,
            searchType
        }
    })

// BookStore
export const createBookStore = async (userId: string, bookstore: Omit<BookstoreUncheckedCreateInput, "id" | "userId">)
    : Promise<Bookstore> => await prisma.bookstore.create({
        data: { userId, ...bookstore }
    })

export const getBookstoreStats = async (bookstoreId: string)
    : Promise<Bookstore | null> => await prisma.bookstore.findUnique({
        where: { id: bookstoreId },
        include: {
            _count: {
                select: {
                    scanEvents: true,
                    emailCaptures: true,
                }
            }
        }
    })

