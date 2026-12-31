export function NotFound() {
  return (
    <>
      <h1 class="sr-only">Not found</h1>
      {/* The saved page has no script to end the wait for Korean, and doesn't need one. */}
      <div class="visible space-y-4">
        <p>There is no page at this address.</p>
        <p lang="ko">이 주소에는 페이지가 없습니다.</p>
      </div>
    </>
  );
}
