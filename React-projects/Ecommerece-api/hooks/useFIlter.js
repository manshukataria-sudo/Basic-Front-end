export function useFilter(allData, input, dropDown) {
  return allData.filter(
    (ele) =>
      ele.title.toLowerCase().includes(input) &&
      ele.category.startsWith(dropDown),
  );
}
