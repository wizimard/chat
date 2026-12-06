import type { TypedSchema, TypedSchemaError } from 'vee-validate'
import type { z } from 'zod'

// TODO: refactor
/**
 * Adapter: zod v4 schema -> vee-validate TypedSchema.
 * (`@vee-validate/zod` targets zod v3, so we keep our own thin adapter.)
 */
export function toTypedSchema<TSchema extends z.ZodType>(
    schema: TSchema,
): TypedSchema<z.input<TSchema>, z.output<TSchema>> {
    return {
        __type: 'VVTypedSchema',
        async parse(values) {
            const result = await schema.safeParseAsync(values)
            if (result.success) return { value: result.data, errors: [] }

            const grouped = new Map<string, string[]>()
            for (const issue of result.error.issues) {
                const path = issue.path.map(String).join('.')
                grouped.set(path, [...(grouped.get(path) ?? []), issue.message])
            }

            const errors: TypedSchemaError[] = [...grouped].map(([path, messages]) => ({
                path,
                errors: messages,
            }))
            return { errors }
        },
    }
}
