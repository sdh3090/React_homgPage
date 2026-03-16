import { useMemo } from "react";

export function useFilteredProducts(products, filterFn, deps = []) {
  return useMemo(() => {
    return products.filter(filterFn);
  }, [products, filterFn, ...deps]);
}

// Category/Search처럼 “상품을 조건으로 걸러내는(필터링하는) 로직”이 여러 곳에서 반복될 때,
// 그 공통 로직을 한 파일(한 함수)로 모아서 재사용하려는 목적