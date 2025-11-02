export class MoneyVO {
    private readonly amount: number;
    private readonly currency: string;

    constructor(amount: number, currency: string) {
        if (amount < 0) {
            throw new Error('Amount cannot be negative');
        }
        if (!currency || currency.length !== 3) {
            throw new Error('Invalid currency code');
        }
        this.amount = amount;
        this.currency = currency.toUpperCase();
    }

    get value(): number {
        return this.amount;
    }

    get currencyCode(): string {
        return this.currency;
    }

    add(other: MoneyVO): MoneyVO {
        if (this.currency !== other.currency) {
            throw new Error('Cannot add amounts with different currencies');
        }
        return new MoneyVO(this.amount + other.amount, this.currency);
    }

    subtract(other: MoneyVO): MoneyVO {
        if (this.currency !== other.currency) {
            throw new Error('Cannot subtract amounts with different currencies');
        }
        const result = this.amount - other.amount;
        if (result < 0) {
            throw new Error('Resulting amount cannot be negative');
        }
        return new MoneyVO(result, this.currency);
    }
}

export class WeightVO {
    private readonly weight: number; // in kilograms

    constructor(weight: number) {
        if (weight < 0) {
            throw new Error('Weight cannot be negative');
        }
        this.weight = weight;
    }

    get value(): number {
        return this.weight;
    }

    add(other: WeightVO): WeightVO {
        return new WeightVO(this.weight + other.weight);
    }

    subtract(other: WeightVO): WeightVO {
        const result = this.weight - other.weight;
        if (result < 0) {
            throw new Error('Resulting weight cannot be negative');
        }
        return new WeightVO(result);
    }
}

export class OrderStatusVO {
    private readonly status: 'pending' | 'shipped' | 'delivered' | 'cancelled';

    constructor(status: 'pending' | 'shipped' | 'delivered' | 'cancelled') {
        let allowed = ['pending', 'shipped', 'delivered', 'cancelled'];
        if (!allowed.includes(status as any)) {
            throw new Error(`Invalid order status: ${status}`);
        }
        this.status = status;
    }

    get value(): 'pending' | 'shipped' | 'delivered' | 'cancelled' {
        return this.status;
    }
}

export class TrackingNumberVO {
    private readonly trackingNumber: string;

    constructor(trackingNumber: string) {
        if (!trackingNumber || trackingNumber.trim().length === 0) {
            throw new Error('Tracking number cannot be empty');
        }
        this.trackingNumber = trackingNumber;
    }

    get value(): string {
        return this.trackingNumber;
    }
}

export class AddressVO {
    private readonly address: string;

    constructor(address: string) {
        if (!address || address.trim().length === 0) {
            throw new Error('Address cannot be empty');
        }
        this.address = address;
    }

    get value(): string {
        return this.address;
    }
}

export class QuantityVO {
    private readonly quantity: number;

    constructor(quantity: number) {
        if (quantity < 0) {
            throw new Error('Quantity cannot be negative');
        }
        this.quantity = quantity;
    }

    get value(): number {
        return this.quantity;
    }
}

export class ProductIDVO {
    private readonly productId: string;

    constructor(productId: string) {
        if (!productId || productId.trim().length === 0) {
            throw new Error('Product ID cannot be empty');
        }
        this.productId = productId;
    }

    get value(): string {
        return this.productId;
    }
}

export class DateRangeVO {
    private readonly startDate: Date;
    private readonly endDate: Date;

    constructor(startDate: Date, endDate: Date) {
        if (startDate > endDate) {
            throw new Error('Start date cannot be after end date');
        }
        this.startDate = startDate;
        this.endDate = endDate;
    }

    get start(): Date {
        return this.startDate;
    }

    get end(): Date {
        return this.endDate;
    }
}

export class ShipmentMethodVO {
  private readonly method: 'standard' | 'express' | 'overnight';

  constructor(method: string) {
    const allowed = ['standard', 'express', 'overnight'] as const;
    if (!allowed.includes(method as any)) {
      throw new Error(`Invalid shipment method: ${method}`);
    }
    this.method = method as typeof allowed[number];
  }

  get value(): 'standard' | 'express' | 'overnight' {
    return this.method;
  }
}
