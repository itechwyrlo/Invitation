import { notifyTimeSelected, FORMSPREE_ENDPOINT } from './notify'

afterEach(() => {
  vi.unstubAllGlobals()
})

test('posts the selected time to the configured endpoint', () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true })
  vi.stubGlobal('fetch', fetchMock)

  notifyTimeSelected({ time: '18:00', activities: ['jogging'] })

  expect(fetchMock).toHaveBeenCalledTimes(1)
  const [url, options] = fetchMock.mock.calls[0]
  expect(url).toBe(FORMSPREE_ENDPOINT)
  const body = JSON.parse(options.body)
  expect(body.message).toContain('6:00 PM')
})

test('does not throw when fetch rejects', () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))
  expect(() =>
    notifyTimeSelected({ time: '17:00', activities: ['jogging'] })
  ).not.toThrow()
})
