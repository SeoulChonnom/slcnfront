import { resolvePageFrame } from '@/app/shells/page-frame';

describe('resolvePageFrame', () => {
  it.each([
    ['/main', 'shell'],
    ['/main/travel', 'shell'],
    ['/main/map', 'shell'],
    ['/main/calendar', 'shell'],
    ['/main/calendar/week', 'shell'],
    ['/main/shoesRecom', 'shell'],
    ['/main/inspection', 'shell'],
    ['/main/travel/t1', 'standard'],
    ['/main/map/m1', 'standard'],
    ['/main/nike/pegasus', 'standard'],
    ['/main/inspection/questions', 'standard'],
    ['/main/inspection/a1', 'standard'],
    ['/main/inspection/a1/property/p1', 'standard'],
    ['/main/travel/register', 'text'],
    ['/main/travel/t1/edit', 'text'],
    ['/main/map/register', 'text'],
    ['/main/inspection/register', 'text'],
    ['/main/inspection/a1/visit/v1/edit', 'text'],
    ['/main/inspection/a1/visit/v1/property/p1/edit', 'text'],
    ['/main/404', 'text'],
    ['/main/unknown-path', 'text'],
  ])('%s takes the %s frame', (pathname, frame) => {
    expect(resolvePageFrame(pathname)).toBe(frame);
  });

  it('leaves the house finder unframed', () => {
    expect(resolvePageFrame('/main/house')).toBeNull();
  });
});
