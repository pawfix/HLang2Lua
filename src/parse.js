function parse(str) {
    const root = {}
    const stack = [root]

    for (const raw of str.split('\n')) {
        const line = raw.trim()

        if (!line || line.startsWith('#')) continue

        const clean = line.replace(/\s+#.*$/, '')

        if (clean.endsWith('{')) {
            const name = clean.slice(0, -1).trim()

            const obj = {}

            stack[stack.length - 1][name] = obj
            stack.push(obj)

            continue
        }

        if (clean === '}') {
            stack.pop()
            continue
        }

        const eq = clean.indexOf('=')

        if (eq !== -1) {
            const key = clean.slice(0, eq).trim()
            const value = clean.slice(eq + 1).trim()

            const current = stack[stack.length - 1]

            if (current[key] === undefined) {
                current[key] = value
            } else if (Array.isArray(current[key])) {
                current[key].push(value)
            } else {
                current[key] = [current[key], value]
            }
        }
    }

    return root
}