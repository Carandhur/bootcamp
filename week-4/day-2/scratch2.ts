interface Rejection {
  elementId: number;
  field: string;
  message: string;
}

const rejectionId: Rejection[] = [];
rejectionId.push(4, "category", "category must be allowed, got Garden");
console.log(rejectionId);
